import { useState } from "react";
import {
  ChartArea,
  Coins,
  RotateCcw,
  SlidersHorizontal,
  Table2,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GrowthChart, GrowthTable, Breakdown, duration } from "./growth-chart";
import { projectGrowth } from "@/lib/compound-interest";

const defaults = {
  initial: "10000",
  deposit: "500",
  rate: "10",
  frequency: "12",
  years: "20",
  months: "0",
};
const frequencies = {
  1: "Yearly",
  2: "Twice a year",
  4: "Quarterly",
  12: "Monthly",
  365: "Daily",
};
const currencies = {
  USD: "$",
  MYR: "RM",
  EUR: "€",
  GBP: "£",
  SGD: "S$",
  INR: "₹",
  CAD: "C$",
  AUD: "A$",
};

function AmountField({
  id,
  label,
  prefix,
  suffix,
  value,
  onChange,
  error,
  integer,
}) {
  return (
    <div className="grid min-w-0 content-start gap-2.5">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        {prefix && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-muted-foreground"
          >
            {prefix}
          </span>
        )}
        <Input
          className={`h-10 tabular-nums ${prefix ? "pl-10" : ""} ${suffix ? "pr-10" : ""}`}
          id={id}
          placeholder={id === "deposit" ? "0" : undefined}
          inputMode={integer ? "numeric" : "decimal"}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? id + "-error" : undefined}
        />
        {suffix && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted-foreground"
          >
            {suffix}
          </span>
        )}
      </div>
      {error && (
        <p className="text-xs text-destructive" id={id + "-error"}>
          {error}
        </p>
      )}
    </div>
  );
}

function validate(fields) {
  const errors = {};
  for (const key of ["initial", "deposit", "rate"]) {
    if (key === "deposit" && fields[key] === "") continue;
    const limit = key === "rate" ? 100 : 1_000_000_000;
    if (
      !/^(?:\d+\.?\d*|\.\d+)$/.test(fields[key]) ||
      Number(fields[key]) > limit
    )
      errors[key] =
        `Enter a number from 0 to ${limit.toLocaleString("en-US")}.`;
  }
  for (const [key, limit] of [
    ["years", 100],
    ["months", 11],
  ]) {
    if (!/^\d+$/.test(fields[key]) || Number(fields[key]) > limit)
      errors[key] = `Use whole numbers from 0 to ${limit}.`;
  }
  if (Number(fields.years) === 0 && Number(fields.months) === 0)
    errors.months = "Enter at least one month.";
  return errors;
}

export default function CompoundCalculator() {
  const [fields, setFields] = useState(defaults);
  const [currency, setCurrency] = useState("USD");
  const errors = validate(fields);
  const format = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
  });
  const money = format.format;
  const rows = Object.keys(errors).length
    ? null
    : projectGrowth({
        initial: Number(fields.initial),
        deposit: Number(fields.deposit),
        rate: Number(fields.rate),
        frequency: Number(fields.frequency),
        months: Number(fields.years) * 12 + Number(fields.months),
      });
  const last = rows?.at(-1);
  function field(key) {
    return {
      id: key,
      value: fields[key],
      error: errors[key],
      onChange: (value) =>
        setFields((previous) => ({ ...previous, [key]: value })),
    };
  }

  return (
    <div className="space-y-7 py-8 sm:py-10">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="page-title">Compound interest calculator</h1>
          <p className="mt-2 text-muted-foreground">
            See how your contributions and reinvested interest grow over time.
          </p>
        </div>
        <Select value={currency} onValueChange={setCurrency}>
          <SelectTrigger aria-label="Currency">
            <Coins className="size-4" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.keys(currencies).map((code) => (
              <SelectItem key={code} value={code}>
                {code}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </header>
      <div className="grid gap-6 lg:grid-cols-[minmax(310px,30%)_minmax(0,1fr)]">
        <Card className="min-w-0 gap-5 shadow-xs">
          <CardHeader className="flex items-center justify-between px-5 sm:px-6">
            <CardTitle>
              <h2 className="flex items-center gap-2">
                <SlidersHorizontal className="size-4" />
                Investment details
              </h2>
            </CardTitle>
            <Button
              size="sm"
              variant="ghost"
              className="-mr-2 text-muted-foreground"
              onClick={() => setFields(defaults)}
            >
              <RotateCcw className="size-3.5" /> Reset
            </Button>
          </CardHeader>
          <CardContent className="grid flex-1 content-between gap-5 px-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-1">
            <AmountField
              {...field("initial")}
              label="Initial investment"
              prefix={currencies[currency]}
            />
            <AmountField
              {...field("deposit")}
              label="Monthly contribution"
              prefix={currencies[currency]}
            />
            <AmountField
              {...field("rate")}
              label="Annual interest rate"
              suffix="%"
            />
            <div className="grid content-start gap-2.5">
              <Label htmlFor="frequency">Compounding frequency</Label>
              <Select
                value={fields.frequency}
                onValueChange={field("frequency").onChange}
              >
                <SelectTrigger
                  className="w-full data-[size=default]:h-10"
                  id="frequency"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(frequencies).map(([value, name]) => (
                    <SelectItem key={value} value={value}>
                      {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:col-span-2 lg:col-span-1">
              <AmountField {...field("years")} label="Years" integer />
              <AmountField {...field("months")} label="Months" integer />
            </div>
          </CardContent>
        </Card>
        <Card className="min-w-0 shadow-xs">
          <CardContent className="flex flex-1 flex-col px-5 sm:px-6">
            <Tabs defaultValue="chart" className="flex-1 gap-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div
                  aria-live="polite"
                  aria-atomic
                  className="min-w-0 space-y-1.5"
                >
                  <h2 className="text-sm font-medium text-muted-foreground">
                    Projected balance{last && ` after ${duration(last.month)}`}
                  </h2>
                  {last && (
                    <>
                      <p className="text-3xl font-semibold tracking-tight tabular-nums [overflow-wrap:anywhere] sm:text-4xl">
                        {money(last.balance)}
                      </p>
                      <p className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
                        <TrendingUp className="bid-text size-4" />
                        <span className="bid-text font-medium tabular-nums [overflow-wrap:anywhere]">
                          {money(last.simple + last.compound)}
                        </span>
                        total interest
                      </p>
                    </>
                  )}
                </div>
                <TabsList aria-label="Projection view">
                  <TabsTrigger value="chart">
                    <ChartArea />
                    Chart
                  </TabsTrigger>
                  <TabsTrigger value="table">
                    <Table2 />
                    Table
                  </TabsTrigger>
                </TabsList>
              </div>
              {last ? (
                <>
                  <TabsContent value="chart" className="flex items-center">
                    <GrowthChart
                      rows={rows}
                      money={money}
                      currency={currency}
                    />
                  </TabsContent>
                  <TabsContent value="table" className="min-w-0">
                    <GrowthTable rows={rows} money={money} />
                  </TabsContent>
                  <Breakdown last={last} money={money} />
                </>
              ) : (
                <p
                  role="status"
                  className="m-auto py-12 text-center text-sm text-muted-foreground"
                >
                  Check the highlighted fields to see your projection.
                </p>
              )}
            </Tabs>
          </CardContent>
        </Card>
      </div>
      <p className="text-sm leading-6 text-muted-foreground">
        Estimates assume a fixed annual rate and month-end contributions.
        Interest accrues throughout each period and is reinvested at the
        selected frequency. Daily compounding assumes 365 days per year. Fees,
        taxes and inflation are excluded.
      </p>
    </div>
  );
}
