"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ColorType,
  CrosshairMode,
  createChart,
  type CandlestickData,
  type HistogramData,
  type IChartApi,
  type UTCTimestamp
} from "lightweight-charts";

import {
  buildCandleRows,
  ChartTooltip,
  formatChartDate,
  formatNumber,
  getTooltipPosition,
  hiddenTooltip,
  type ChartTooltipState
} from "@/components/charts/ChartTooltip";

type CandlePoint = CandlestickData<UTCTimestamp>;
type LiquidationPoint = HistogramData<UTCTimestamp>;

function buildMockLiquidationsData() {
  const start = Math.floor(Date.UTC(2025, 9, 1) / 1000);
  let previousClose = 64200;

  const candles: CandlePoint[] = [];
  const liquidations: LiquidationPoint[] = [];

  for (let index = 0; index < 86; index += 1) {
    const squeeze = index > 24 && index < 39 ? (index - 24) * 210 : 0;
    const longFlush = index > 46 && index < 55 ? -(index - 46) * 520 : 0;
    const shortFlush = index > 64 && index < 73 ? (index - 64) * 390 : 0;
    const open = previousClose;
    const targetClose =
      64200 +
      index * 52 +
      Math.sin(index / 3.4) * 620 +
      squeeze +
      longFlush +
      shortFlush;
    const close = Math.round(open + (targetClose - open) * 0.55);
    const wick = 280 + Math.abs(Math.sin(index / 2.2)) * 390;
    const high = Math.round(Math.max(open, close) + wick);
    const low = Math.round(Math.min(open, close) - wick * 0.84);
    const longLiquidationSpike =
      index === 48 ? 4600 : index === 50 ? 6200 : index === 53 ? 3800 : 0;
    const shortLiquidationSpike =
      index === 66 ? 3100 : index === 69 ? 5400 : index === 71 ? 4200 : 0;
    const baseLiquidations = 520 + Math.abs(Math.sin(index / 4.5)) * 360;
    const isLongLiquidation = longLiquidationSpike >= shortLiquidationSpike;
    const value = Math.round(
      baseLiquidations +
        Math.max(longLiquidationSpike, shortLiquidationSpike) +
        (index > 24 && index < 39 ? 720 : 0)
    );

    candles.push({
      time: (start + index * 24 * 60 * 60) as UTCTimestamp,
      open,
      high,
      low,
      close
    });

    liquidations.push({
      time: (start + index * 24 * 60 * 60) as UTCTimestamp,
      value,
      color: isLongLiquidation
        ? "rgba(255, 107, 107, 0.58)"
        : "rgba(75, 214, 255, 0.58)"
    });

    previousClose = close;
  }

  return { candles, liquidations };
}

export function LiquidationsChart() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const [tooltip, setTooltip] = useState<ChartTooltipState>(hiddenTooltip);
  const data = useMemo(buildMockLiquidationsData, []);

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
          top: 0.12,
          bottom: 0.28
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
      title: "BTC perp mock"
    });
    const liquidationSeries = chart.addHistogramSeries({
      color: "rgba(255, 107, 107, 0.5)",
      priceFormat: {
        type: "volume"
      },
      priceLineVisible: false,
      priceScaleId: "",
      title: "Liquidations"
    });

    liquidationSeries.priceScale().applyOptions({
      scaleMargins: {
        top: 0.78,
        bottom: 0
      }
    });
    candleSeries.setData(data.candles);
    liquidationSeries.setData(data.liquidations);
    chart.subscribeCrosshairMove((param) => {
      if (!param.time || !param.point || !containerRef.current) {
        setTooltip(hiddenTooltip);
        return;
      }

      const candle = param.seriesData.get(candleSeries) as CandlePoint | undefined;
      const liquidation = param.seriesData.get(liquidationSeries) as
        | LiquidationPoint
        | undefined;

      if (!candle) {
        setTooltip(hiddenTooltip);
        return;
      }

      const liquidationValue = liquidation?.value ?? 0;
      const isLongFlush = liquidation?.color?.includes("255, 107") ?? false;
      const position = getTooltipPosition(param.point, containerRef.current);

      setTooltip({
        visible: true,
        ...position,
        title: `BTC perp - ${formatChartDate(param.time)}`,
        rows: [
          ...buildCandleRows(candle),
          ...(liquidation
            ? [
                {
                  label: "Liquidations",
                  value: formatNumber(liquidationValue),
                  tone: isLongFlush ? ("red" as const) : ("cyan" as const)
                },
                {
                  label: "Type dominant",
                  value: isLongFlush ? "Longs liquidés" : "Shorts liquidés",
                  tone: isLongFlush ? ("red" as const) : ("cyan" as const)
                }
              ]
            : [])
        ],
        note:
          liquidationValue > 3500
            ? "Pic de liquidation : mouvement potentiellement forcé."
            : "Liquidations plus faibles : moins d'effet mécanique visible."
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
            BTC perp fictif : bougies et liquidations
          </h2>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-medium text-white/62">
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1">
            Bougies BTC
          </span>
          <span className="rounded-full border border-signal-red/25 bg-signal-red/10 px-3 py-1">
            Longs liquidés
          </span>
          <span className="rounded-full border border-signal-cyan/25 bg-signal-cyan/10 px-3 py-1">
            Shorts liquidés
          </span>
        </div>
      </div>

      <div className="relative mt-5 h-[340px] overflow-hidden rounded-md border border-white/10 bg-black/25 p-2">
        <div className="h-full w-full" ref={containerRef} />
        <ChartTooltip tooltip={tooltip} />
      </div>

      <p className="mt-4 text-sm leading-6 text-white/55">
        Données mockées pédagogiques : les histogrammes illustrent des zones de
        liquidation fictives, sans donnée externe ni signal de trading réel.
      </p>
    </section>
  );
}
