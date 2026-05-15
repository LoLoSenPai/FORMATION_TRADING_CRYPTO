"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ColorType,
  CrosshairMode,
  createChart,
  type CandlestickData,
  type IChartApi,
  type UTCTimestamp
} from "lightweight-charts";

import {
  buildCandleRows,
  ChartTooltip,
  formatChartDate,
  formatSignedPercent,
  getTooltipPosition,
  hiddenTooltip,
  type ChartTooltipState
} from "@/components/charts/ChartTooltip";

type CandlePoint = CandlestickData<UTCTimestamp>;

function buildMockVolatilityData() {
  const start = Math.floor(Date.UTC(2025, 3, 1) / 1000);
  let previousClose = 50100;

  return Array.from({ length: 72 }, (_, index) => {
    const phase =
      index < 24 ? "compression" : index < 44 ? "expansion" : "instable";
    const direction =
      phase === "compression"
        ? Math.sin(index / 2.8) * 90
        : phase === "expansion"
          ? 230 + Math.sin(index / 2.2) * 340
          : Math.sin(index * 1.2) * 520 - 60;
    const wickSize =
      phase === "compression"
        ? 170 + Math.abs(Math.sin(index)) * 90
        : phase === "expansion"
          ? 420 + Math.abs(Math.sin(index / 1.8)) * 420
          : 760 + Math.abs(Math.cos(index / 2)) * 560;
    const open = previousClose;
    const close = Math.round(previousClose + direction);
    const high = Math.round(Math.max(open, close) + wickSize);
    const low = Math.round(Math.min(open, close) - wickSize * 0.78);

    previousClose = close;

    return {
      time: (start + index * 24 * 60 * 60) as UTCTimestamp,
      open,
      high,
      low,
      close
    };
  });
}

export function VolatilityChart() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const [tooltip, setTooltip] = useState<ChartTooltipState>(hiddenTooltip);
  const candles = useMemo(buildMockVolatilityData, []);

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

    candleSeries.setData(candles);
    chart.subscribeCrosshairMove((param) => {
      if (!param.time || !param.point || !containerRef.current) {
        setTooltip(hiddenTooltip);
        return;
      }

      const candle = param.seriesData.get(candleSeries) as CandlePoint | undefined;

      if (!candle) {
        setTooltip(hiddenTooltip);
        return;
      }

      const amplitude = ((candle.high - candle.low) / candle.open) * 100;
      const position = getTooltipPosition(param.point, containerRef.current);

      setTooltip({
        visible: true,
        ...position,
        title: `BTC - ${formatChartDate(param.time)}`,
        rows: [
          ...buildCandleRows(candle),
          {
            label: "Amplitude",
            value: formatSignedPercent(amplitude).replace("+", ""),
            tone: amplitude > 3 ? "amber" : "cyan"
          }
        ],
        note:
          amplitude > 3
            ? "Bougie large : le marché change de rythme."
            : "Bougie serrée : phase plus compressée."
      });
    });
    chart.timeScale().fitContent();
    chartRef.current = chart;

    return () => {
      chartRef.current = null;
      chart.remove();
    };
  }, [candles]);

  return (
    <section className="rounded-lg border border-white/10 bg-ink-800/80 p-5 shadow-panel">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium text-signal-cyan">Graphique pédagogique</p>
          <h2 className="mt-1 text-2xl font-semibold text-white">
            BTC fictif : compression puis expansion
          </h2>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-medium text-white/62">
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1">
            Bougies BTC
          </span>
          <span className="rounded-full border border-signal-cyan/25 bg-signal-cyan/10 px-3 py-1">
            Compression
          </span>
          <span className="rounded-full border border-signal-amber/25 bg-signal-amber/10 px-3 py-1">
            Expansion
          </span>
        </div>
      </div>

      <div className="relative mt-5 h-[320px] overflow-hidden rounded-md border border-white/10 bg-black/25 p-2">
        <div className="h-full w-full" ref={containerRef} />
        <ChartTooltip tooltip={tooltip} />
      </div>

      <p className="mt-4 text-sm leading-6 text-white/55">
        Données OHLC mockées : observe surtout la taille des bougies et des
        mèches, pas la direction comme un signal automatique.
      </p>
    </section>
  );
}
