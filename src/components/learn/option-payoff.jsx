import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const strike = 50;
const premium = 2;
const shares = 100;
const types = ["Call", "Put"];
const x = (price) => 42 + (price - 40) * 15;
const y = (profit) => 144 - profit * 0.15;

export function OptionPayoff() {
  const [type, setType] = useState("Call");
  const [price, setPrice] = useState(51);
  const direction = type === "Call" ? 1 : -1;
  const breakEven = strike + direction * premium;
  const value = Math.max(0, direction * (price - strike)) * shares;
  const cost = premium * shares;
  const profit = value - cost;
  const result = profit === 0 ? "Break-even" : profit > 0 ? "Profit" : "Loss";
  const color = profit === 0 ? "" : profit > 0 ? "bid-text" : "ask-text";
  return (
    <figure className="scroll-mt-32 overflow-hidden rounded-xl border bg-card shadow-xs sm:scroll-mt-24 [&_[role=tab]]:scroll-mt-36 sm:[&_[role=tab]]:scroll-mt-28">
      <Tabs value={type} onValueChange={setType} className="gap-0">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 sm:px-5">
          <TabsList aria-label="Option type">
            {types.map((name) => (
              <TabsTrigger key={name} value={name} className="px-5">
                {name}
              </TabsTrigger>
            ))}
          </TabsList>
          <p className="text-xs text-muted-foreground">
            $50 strike · $2 premium · 100 shares
          </p>
        </div>
        <TabsContent value={type} className="px-4 pt-5 sm:px-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-medium">Buyer’s profit or loss</span>
            <span className="text-sm text-muted-foreground">
              Break-even at ${breakEven}
            </span>
          </div>
          <svg
            viewBox="0 0 360 205"
            className="mx-auto w-full max-w-[540px] text-[12px] text-muted-foreground sm:text-[10px]"
            role="img"
            aria-label={`${type} at expiration. The buyer loses $200 ${type === "Call" ? "at or below" : "at or above"} $50 and breaks even at $${breakEven}. Each $1 ${type === "Call" ? "rise above" : "fall below"} break-even adds $100 of profit.`}
          >
            {[800, 400, 0, -200].map((level) => (
              <g key={level}>
                <path
                  d={`M42 ${y(level)}H342`}
                  stroke="currentColor"
                  strokeOpacity={level === 0 ? 0.6 : 0.18}
                  strokeDasharray={level === 0 ? "" : "3 3"}
                />
                <text
                  x="35"
                  y={y(level) + 3}
                  fill="currentColor"
                  textAnchor="end"
                >
                  {level < 0 ? "−" : ""}${Math.abs(level)}
                </text>
              </g>
            ))}
            {[40, 45, 50, 55, 60].map((tick) => (
              <text
                key={tick}
                x={x(tick)}
                y="194"
                fill="currentColor"
                textAnchor="middle"
              >
                ${tick}
              </text>
            ))}
            <g fill="none" strokeWidth="2.5" strokeLinejoin="round">
              <path
                d={`M${x(strike - direction * 10)} ${y(-cost)} H${x(strike)} L${x(breakEven)} ${y(0)}`}
                className="stroke-rose-500"
              />
              <path
                d={`M${x(breakEven)} ${y(0)} L${x(strike + direction * 10)} ${y(800)}`}
                className="stroke-emerald-500"
              />
            </g>
            <circle
              cx={x(breakEven)}
              cy={y(0)}
              r="3.5"
              className="fill-background stroke-foreground"
              strokeWidth="1.5"
            />
            <path
              d={`M${x(price)} 16V180`}
              className="stroke-foreground"
              strokeDasharray="3 3"
              opacity=".6"
            />
            <circle
              cx={x(price)}
              cy={y(profit)}
              r="5"
              className="fill-foreground stroke-background"
              strokeWidth="2"
            />
          </svg>
          <div className="mt-2 flex items-center justify-between text-sm font-medium">
            <span id="expiry-price">Stock price at expiration</span>
            <span className="font-mono">${price}</span>
          </div>
          <Slider
            min={40}
            max={60}
            step={1}
            value={[price]}
            onValueChange={([next]) => setPrice(next)}
            thumbProps={{
              "aria-labelledby": "expiry-price",
              "aria-valuetext": `$${price}`,
            }}
          />
        </TabsContent>
      </Tabs>
      <figcaption
        className="border-t bg-muted/30 px-4 py-4 sm:px-5"
        aria-live="polite"
        aria-atomic
      >
        <div className="flex flex-wrap items-center justify-between gap-2 tabular-nums">
          <span className="text-sm">
            ${value.toLocaleString("en-US")} value − ${cost} paid
          </span>
          <strong className={color}>
            {result}
            {profit !== 0 && ` of $${Math.abs(profit)}`}
          </strong>
        </div>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">
          {value === 0
            ? `The ${type.toLowerCase()} expires worthless. The buyer loses the premium.`
            : profit < 0
              ? "The option is in the money, but its value covers only part of the premium."
              : profit === 0
                ? "The option’s value exactly covers the premium."
                : `The ${type.toLowerCase()} is worth $${value / shares} per share. After the premium, the buyer gains $${profit / shares} per share.`}
        </p>
      </figcaption>
    </figure>
  );
}
