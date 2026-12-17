import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const series = {
  principal: { label: "Your money", color: "var(--growth-blue)" },
  simple: { label: "Interest on deposits", color: "var(--growth-violet)" },
  compound: { label: "Interest on interest", color: "var(--growth-green)" },
};
const palette =
  "[--growth-blue:#3478ed] [--growth-violet:#8b5cf6] [--growth-green:#059669] dark:[--growth-blue:#60a5fa] dark:[--growth-violet:#a78bfa] dark:[--growth-green:#34d399]";

export function duration(month) {
  const years = Math.floor(month / 12);
  const months = month % 12;
  return (
    [
      years && `${years} year${years === 1 ? "" : "s"}`,
      months && `${months} month${months === 1 ? "" : "s"}`,
    ]
      .filter(Boolean)
      .join(" ") || "Start"
  );
}

function tickLabel(month) {
  if (!month) return "Start";
  if (month < 12) return `${month}m`;
  return `${Math.floor(month / 12)}y` + (month % 12 ? ` ${month % 12}m` : "");
}

export function Breakdown({ last, money }) {
  return (
    <dl className={`grid gap-3 border-t pt-5 sm:grid-cols-3 ${palette}`}>
      {Object.entries(series).map(([key, item]) => (
        <div
          key={key}
          className="flex flex-wrap items-center justify-between gap-1.5 sm:block sm:space-y-1.5"
        >
          <dt className="flex items-center gap-2 text-sm text-muted-foreground">
            <span
              className="size-2.5 shrink-0 rounded-[3px]"
              style={{ backgroundColor: item.color }}
            />
            {item.label}
          </dt>
          <dd className="font-semibold tracking-tight tabular-nums [overflow-wrap:anywhere] sm:text-lg">
            {money(last[key])}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function GrowthChart({ rows, money, currency }) {
  const end = rows.at(-1).month;
  const step = end <= 12 ? Math.ceil(end / 6) : 12 * Math.ceil(end / 72);
  const ticks = rows
    .filter(({ month }) => month % step === 0 && month < end)
    .map((row) => row.month);
  ticks.push(end);
  const axis = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    notation: "compact",
    maximumSignificantDigits: 3,
  });
  return (
    <ChartContainer
      config={series}
      className={`aspect-auto h-[275px] w-full min-w-0 ${palette}`}
    >
      <AreaChart
        accessibilityLayer
        aria-label="Balance by contribution and interest over time"
        data={rows}
        margin={{ top: 10, right: 8, bottom: 4 }}
      >
        <defs>
          {Object.keys(series).map((key) => (
            <linearGradient
              key={key}
              id={`fill-${key}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor={`var(--color-${key})`}
                stopOpacity={0.55}
              />
              <stop
                offset="100%"
                stopColor={`var(--color-${key})`}
                stopOpacity={0.16}
              />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid
          vertical={false}
          stroke="var(--border)"
          strokeDasharray="4 4"
        />
        <XAxis
          dataKey="month"
          stroke="var(--muted-foreground)"
          axisLine={false}
          tickLine={false}
          tickMargin={10}
          ticks={ticks}
          interval="preserveStartEnd"
          minTickGap={20}
          tickFormatter={tickLabel}
        />
        <YAxis
          width="auto"
          stroke="var(--muted-foreground)"
          tickCount={6}
          axisLine={false}
          tickLine={false}
          tickMargin={10}
          tickFormatter={axis.format}
          domain={[0, "auto"]}
        />
        <ChartTooltip
          cursor={{ stroke: "var(--muted-foreground)", strokeDasharray: "4 4" }}
          content={
            <ChartTooltipContent
              className="gap-3 p-3"
              labelFormatter={(_, payload) => {
                const point = payload[0].payload;
                return (
                  <div className="flex justify-between gap-4">
                    <span>{duration(point.month)}</span>
                    <span>{money(point.balance)}</span>
                  </div>
                );
              }}
              formatter={(value, name) => (
                <div className="flex w-full items-center gap-2">
                  <span
                    className="size-2 rounded-xs"
                    style={{ backgroundColor: series[name].color }}
                  />
                  <span className="mr-auto text-muted-foreground">
                    {series[name].label}
                  </span>
                  <span className="font-medium tabular-nums">
                    {money(value)}
                  </span>
                </div>
              )}
            />
          }
        />
        {Object.keys(series).map((key) => (
          <Area
            key={key}
            dataKey={key}
            stackId="balance"
            type="linear"
            fill={`url(#fill-${key})`}
            fillOpacity={1}
            stroke={`var(--color-${key})`}
            strokeWidth={rows.at(-1)[key] > 0 ? 2 : 0}
            isAnimationActive={false}
          />
        ))}
      </AreaChart>
    </ChartContainer>
  );
}

export function GrowthTable({ rows, money }) {
  const periods = rows.filter(
    (row) => rows.length <= 13 || row.month % 12 === 0 || row === rows.at(-1),
  );
  return (
    <div className="h-[275px] rounded-md border [&>[data-slot=table-container]]:h-full">
      <Table aria-label="Balance breakdown" className="tabular-nums">
        <TableHeader className="sticky top-0 bg-muted">
          <TableRow>
            <TableHead>Period</TableHead>
            {Object.values(series).map((item) => (
              <TableHead className="text-right" key={item.label}>
                {item.label}
              </TableHead>
            ))}
            <TableHead className="text-right">Balance</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {periods.map((row) => (
            <TableRow key={row.month}>
              <TableCell>{duration(row.month)}</TableCell>
              {Object.keys(series).map((key) => (
                <TableCell className="text-right" key={key}>
                  {money(row[key])}
                </TableCell>
              ))}
              <TableCell className="text-right font-medium">
                {money(row.balance)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
