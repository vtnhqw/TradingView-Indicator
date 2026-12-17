import { useId } from "react";

function OptionsArt() {
  return (
    <>
      <path
        d="M22 100H338 M180 16V137"
        stroke="currentColor"
        strokeOpacity=".32"
        strokeDasharray="4 4"
      />
      <path d="M22 122H180L320 24V122Z" fill="#3b82f6" fillOpacity=".08" />
      <path d="M338 122H180L40 24V122Z" fill="#8b5cf6" fillOpacity=".09" />
      <g strokeWidth="3" fill="none" strokeLinecap="round">
        <path d="M22 122H180L320 24" stroke="#3b82f6" />
        <path d="M338 122H180L40 24" stroke="#8b5cf6" />
      </g>
      <g strokeWidth="2.5" className="fill-card">
        <circle cx="211.43" cy="100" r="4.5" stroke="#3b82f6" />
        <circle cx="148.57" cy="100" r="4.5" stroke="#8b5cf6" />
      </g>
      <g fontSize="12" fontWeight="600">
        <text x="69" y="27" className="fill-violet-700 dark:fill-violet-300">
          Put
        </text>
        <text
          x="291"
          y="27"
          textAnchor="end"
          className="fill-blue-700 dark:fill-blue-300"
        >
          Call
        </text>
      </g>
    </>
  );
}

function OrderBookArt() {
  return (
    <>
      <path
        d="M180 15V137"
        stroke="currentColor"
        strokeOpacity=".3"
        strokeDasharray="4 4"
      />
      {["#10b981", "#f43f5e"].map((color, side) => (
        <g
          key={color}
          transform={side ? "translate(360) scale(-1 1)" : undefined}
        >
          {(side
            ? [95, 119, 62, 100, 76, 31, 22]
            : [108, 86, 126, 84, 55, 40, 18]
          ).map((height, i) => (
            <rect
              key={i}
              x={24 + i * 21}
              y={137 - height}
              width="16"
              height={height}
              rx="2"
              fill={color}
              opacity={0.38 + i * 0.07}
            />
          ))}
        </g>
      ))}
      <path
        d="M23 20H45V42H67V56H86V63H107V89H128V105H149V118H169"
        fill="none"
        stroke="#059669"
        strokeWidth="2"
      />
      <path
        d="M191 115H211V103H232V87H253V63H274V49H295V36H316V22H337"
        fill="none"
        stroke="#f43f5e"
        strokeWidth="2"
      />
    </>
  );
}

function DarvasArt() {
  const candles = [
    132, 117, 86, 65, 73, 97, 84, 67, 72, 91, 99, 79, 63, 71, 59, 38, 46, 31,
    19,
  ];
  return (
    <>
      <rect
        x="60"
        y="52"
        width="207"
        height="60"
        fill="#3b82f6"
        fillOpacity=".09"
        stroke="#3b82f6"
        strokeWidth="1.5"
        rx="3"
      />
      <path d="M267 52H350" stroke="#3b82f6" strokeDasharray="4 3" />
      {candles.slice(1).map((end, index) => {
        const start = candles[index];
        const top = Math.min(start, end);
        const bottom = Math.max(start, end);
        const color = end < start ? "#059669" : "#f43f5e";
        return (
          <g key={index} transform={`translate(${24 + index * 18},0)`}>
            <path
              d={`M0 ${top - 6}V${bottom + 6}`}
              stroke={color}
              strokeWidth="1.5"
            />
            <rect
              x="-5"
              y={top}
              width="10"
              height={bottom - top}
              fill={color}
              rx="1.5"
            />
          </g>
        );
      })}
    </>
  );
}

const artwork = {
  options: OptionsArt,
  "order-book": OrderBookArt,
  darvas: DarvasArt,
};
export function LessonArt({ slug }) {
  const grid = useId();
  const Artwork = artwork[slug];
  if (!Artwork) return null;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 150"
      className="h-36 w-full border-b bg-muted/40 sm:h-40"
    >
      <defs>
        <pattern id={grid} width="30" height="25" patternUnits="userSpaceOnUse">
          <path
            d="M30 0H0V25"
            fill="none"
            stroke="currentColor"
            strokeOpacity=".08"
          />
        </pattern>
      </defs>
      <rect x="-100%" width="300%" height="150" fill={`url(#${grid})`} />
      <Artwork />
    </svg>
  );
}
