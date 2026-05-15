import type { MouseEventParams, Time } from "lightweight-charts";

export type ChartTooltipTone = "green" | "red" | "cyan" | "amber" | "muted";

export type ChartTooltipRow = {
  label: string;
  value: string;
  tone?: ChartTooltipTone;
};

export type ChartTooltipState = {
  visible: boolean;
  x: number;
  y: number;
  title: string;
  rows: ChartTooltipRow[];
  note?: string;
};

type CandleLike = {
  open: number;
  high: number;
  low: number;
  close: number;
};

export const hiddenTooltip: ChartTooltipState = {
  visible: false,
  x: 0,
  y: 0,
  title: "",
  rows: []
};

export function getTooltipPosition(
  point: MouseEventParams<Time>["point"],
  container: HTMLElement,
  tooltipWidth = 260,
  tooltipHeight = 230
) {
  const width = container.clientWidth;
  const height = container.clientHeight;
  const rawX = (point?.x ?? 0) + 16;
  const rawY = (point?.y ?? 0) + 16;

  return {
    x: Math.max(8, Math.min(rawX, Math.max(8, width - tooltipWidth - 8))),
    y: Math.max(8, Math.min(rawY, Math.max(8, height - tooltipHeight - 8)))
  };
}

export function formatChartDate(time: Time) {
  const timestamp = typeof time === "number" ? time * 1000 : Date.parse(String(time));

  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(new Date(timestamp));
}

export function formatNumber(value: number, maximumFractionDigits = 0) {
  return new Intl.NumberFormat("fr-FR", {
    maximumFractionDigits
  }).format(value);
}

export function formatPrice(value: number, maximumFractionDigits = 0) {
  return formatNumber(value, maximumFractionDigits);
}

export function formatSignedPercent(value: number) {
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}

export function formatFundingPercent(value: number) {
  const percent = value * 100;
  const sign = percent > 0 ? "+" : "";
  return `${sign}${percent.toFixed(3)}%`;
}

export function buildCandleRows(candle: CandleLike, maximumFractionDigits = 0) {
  const change = ((candle.close - candle.open) / candle.open) * 100;
  const tone = change >= 0 ? "green" : "red";

  return [
    { label: "Open", value: formatPrice(candle.open, maximumFractionDigits) },
    { label: "High", value: formatPrice(candle.high, maximumFractionDigits) },
    { label: "Low", value: formatPrice(candle.low, maximumFractionDigits) },
    { label: "Close", value: formatPrice(candle.close, maximumFractionDigits) },
    { label: "Variation", value: formatSignedPercent(change), tone }
  ] satisfies ChartTooltipRow[];
}

export function ChartTooltip({ tooltip }: { tooltip: ChartTooltipState }) {
  if (!tooltip.visible) {
    return null;
  }

  const toneClasses: Record<ChartTooltipTone, string> = {
    amber: "text-signal-amber",
    cyan: "text-signal-cyan",
    green: "text-signal-green",
    muted: "text-white/52",
    red: "text-signal-red"
  };

  return (
    <div
      className="pointer-events-none absolute z-20 w-[250px] rounded-md border border-white/12 bg-black/88 p-3 text-xs shadow-panel backdrop-blur"
      style={{ left: tooltip.x, top: tooltip.y }}
    >
      <p className="font-semibold text-white">{tooltip.title}</p>
      <div className="mt-2 grid gap-1.5">
        {tooltip.rows.map((row) => (
          <div className="flex items-center justify-between gap-3" key={row.label}>
            <span className="text-white/48">{row.label}</span>
            <span className={`font-medium ${toneClasses[row.tone ?? "muted"]}`}>
              {row.value}
            </span>
          </div>
        ))}
      </div>
      {tooltip.note ? (
        <p className="mt-2 border-t border-white/10 pt-2 leading-5 text-white/58">
          {tooltip.note}
        </p>
      ) : null}
    </div>
  );
}
