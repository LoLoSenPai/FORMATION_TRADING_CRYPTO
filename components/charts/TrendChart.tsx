"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ColorType,
  CrosshairMode,
  createChart,
  type CandlestickData,
  type IChartApi,
  type LineData,
  type UTCTimestamp
} from "lightweight-charts";

import {
  buildCandleRows,
  ChartTooltip,
  formatChartDate,
  formatPrice,
  getTooltipPosition,
  hiddenTooltip,
  type ChartTooltipState
} from "@/components/charts/ChartTooltip";

type CandlePoint = CandlestickData<UTCTimestamp>;
type IndicatorPoint = LineData<UTCTimestamp>;

function buildMockTrendData() {
  const start = Math.floor(Date.UTC(2025, 0, 1) / 1000);
  let previousClose = 43200;

  const candles: CandlePoint[] = Array.from({ length: 90 }, (_, index) => {
    const open = previousClose;
    const trendDelta = 86 + Math.sin(index / 4) * 92 + Math.cos(index / 9) * 48;
    const rangeNoise = index > 48 && index < 66 ? Math.sin(index * 1.35) * 420 : 0;
    const breakout = index > 68 ? 120 + Math.sin(index / 2.4) * 70 : 0;
    const close = Math.round(open + trendDelta + rangeNoise + breakout);
    const wick = 260 + Math.abs(Math.sin(index / 2.6)) * 380;
    const high = Math.round(Math.max(open, close) + wick);
    const low = Math.round(Math.min(open, close) - wick * 0.82);

    previousClose = close;

    return {
      time: (start + index * 24 * 60 * 60) as UTCTimestamp,
      open,
      high,
      low,
      close
    };
  });

  return {
    candles,
    ema50: computeEma(candles, 50),
    ema200: computeEma(candles, 200)
  };
}

function computeEma(points: CandlePoint[], period: number): IndicatorPoint[] {
  const multiplier = 2 / (period + 1);
  let previous = points[0]?.close ?? 0;

  return points.map((point) => {
    const next = point.close * multiplier + previous * (1 - multiplier);
    previous = next;

    return {
      time: point.time,
      value: Math.round(next)
    };
  });
}

export function TrendChart() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const [tooltip, setTooltip] = useState<ChartTooltipState>(hiddenTooltip);
  const data = useMemo(buildMockTrendData, []);

  useEffect(() => {
    if (!containerRef.current) {
      return;
    }

    const chart = createChart(containerRef.current, {
      autoSize: true,
      layout: {
        attributionLogo: false,
        background: { type: ColorType.Solid, color: "transparent" },
        textColor: "rgba(255,255,255,0.62)",
        fontFamily:
          'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
      },
      localization: {
        locale: "fr-FR",
        priceFormatter: (price: number) => Math.round(price).toLocaleString("fr-FR")
      },
      grid: {
        vertLines: { color: "rgba(255,255,255,0.06)" },
        horzLines: { color: "rgba(255,255,255,0.06)" }
      },
      crosshair: {
        mode: CrosshairMode.Normal
      },
      rightPriceScale: {
        borderColor: "rgba(255,255,255,0.12)",
        scaleMargins: {
          top: 0.14,
          bottom: 0.12
        }
      },
      timeScale: {
        barSpacing: 8,
        borderColor: "rgba(255,255,255,0.12)",
        timeVisible: true
      },
      handleScroll: false,
      handleScale: false
    });

    const candleSeries = chart.addCandlestickSeries({
      upColor: "#3ee68b",
      downColor: "#ff6b6b",
      borderUpColor: "#3ee68b",
      borderDownColor: "#ff6b6b",
      wickUpColor: "#3ee68b",
      wickDownColor: "#ff6b6b",
      priceLineVisible: false,
      title: "BTC mock"
    });
    const ema50Series = chart.addLineSeries({
      color: "#4bd6ff",
      lineWidth: 2,
      priceLineVisible: false,
      title: "EMA 50"
    });
    const ema200Series = chart.addLineSeries({
      color: "#f4c95d",
      lineWidth: 2,
      priceLineVisible: false,
      title: "EMA 200"
    });

    candleSeries.setData(data.candles);
    ema50Series.setData(data.ema50);
    ema200Series.setData(data.ema200);
    chart.subscribeCrosshairMove((param) => {
      if (!param.time || !param.point || !containerRef.current) {
        setTooltip(hiddenTooltip);
        return;
      }

      const candle = param.seriesData.get(candleSeries) as CandlePoint | undefined;
      const ema50 = param.seriesData.get(ema50Series) as IndicatorPoint | undefined;
      const ema200 = param.seriesData.get(ema200Series) as IndicatorPoint | undefined;

      if (!candle) {
        setTooltip(hiddenTooltip);
        return;
      }

      const position = getTooltipPosition(param.point, containerRef.current);
      const aboveEma200 = ema200 ? candle.close >= ema200.value : false;

      setTooltip({
        visible: true,
        ...position,
        title: `BTC - ${formatChartDate(param.time)}`,
        rows: [
          ...buildCandleRows(candle),
          ...(ema50
            ? [{ label: "EMA 50", value: formatPrice(ema50.value), tone: "cyan" as const }]
            : []),
          ...(ema200
            ? [{ label: "EMA 200", value: formatPrice(ema200.value), tone: "amber" as const }]
            : [])
        ],
        note: aboveEma200
          ? "Contexte au-dessus EMA 200, plutôt constructif."
          : "Sous EMA 200, le contexte reste plus fragile."
      });
    });
    chart.timeScale().fitContent();
    chartRef.current = chart;

    return () => {
      chartRef.current = null;
      chart.remove();
    };
  }, [data]);

  return (
    <section className="rounded-lg border border-white/10 bg-ink-800/80 p-5 shadow-panel">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium text-signal-cyan">Graphique pédagogique</p>
          <h2 className="mt-1 text-2xl font-semibold text-white">
            BTC fictif en bougies avec EMA 50 / EMA 200
          </h2>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-medium text-white/62">
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1">
            Bougies BTC
          </span>
          <span className="rounded-full border border-signal-cyan/25 bg-signal-cyan/10 px-3 py-1">
            EMA 50
          </span>
          <span className="rounded-full border border-signal-amber/25 bg-signal-amber/10 px-3 py-1">
            EMA 200
          </span>
        </div>
      </div>

      <div className="relative mt-5 h-[320px] overflow-hidden rounded-md border border-white/10 bg-black/25 p-2">
        <div className="h-full w-full" ref={containerRef} />
        <ChartTooltip tooltip={tooltip} />
      </div>

      <p className="mt-4 text-sm leading-6 text-white/55">
        Données OHLC mockées : les bougies montrent le prix fictif, les lignes
        montrent uniquement les indicateurs EMA.
      </p>
    </section>
  );
}
