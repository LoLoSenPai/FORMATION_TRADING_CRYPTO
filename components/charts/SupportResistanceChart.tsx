"use client";

import { useEffect, useMemo, useRef } from "react";
import {
  ColorType,
  CrosshairMode,
  LineStyle,
  createChart,
  type CandlestickData,
  type IChartApi,
  type UTCTimestamp
} from "lightweight-charts";

type CandlePoint = CandlestickData<UTCTimestamp>;

function buildMockSupportResistanceData() {
  const start = Math.floor(Date.UTC(2025, 8, 1) / 1000);
  let previousClose = 58600;

  return Array.from({ length: 84 }, (_, index) => {
    const supportBounce =
      index > 14 && index < 30 ? Math.sin((index - 14) / 2.5) * 720 : 0;
    const resistanceTest =
      index > 38 && index < 58 ? Math.cos((index - 38) / 3) * 680 : 0;
    const rangeCenter = 60200 + Math.sin(index / 5) * 1180;
    const latePullback = index > 64 ? -(index - 64) * 55 : 0;
    const close = Math.round(
      rangeCenter + supportBounce + resistanceTest + latePullback
    );
    const open = Math.round(
      previousClose + Math.sin(index * 1.3) * 190 + Math.cos(index / 4) * 120
    );
    const wick = 280 + Math.abs(Math.sin(index / 2.1)) * 330;
    const high = Math.round(Math.max(open, close) + wick);
    const low = Math.round(Math.min(open, close) - wick * 0.86);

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

export function SupportResistanceChart() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candles = useMemo(buildMockSupportResistanceData, []);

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
    candleSeries.createPriceLine({
      price: 58600,
      color: "#3ee68b",
      lineWidth: 3,
      lineStyle: LineStyle.Solid,
      axisLabelVisible: true,
      title: "Support"
    });
    candleSeries.createPriceLine({
      price: 62000,
      color: "#f4c95d",
      lineWidth: 3,
      lineStyle: LineStyle.Solid,
      axisLabelVisible: true,
      title: "Résistance"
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
            BTC fictif : support et résistance
          </h2>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-medium text-white/62">
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1">
            Bougies BTC
          </span>
          <span className="rounded-full border border-signal-green/25 bg-signal-green/10 px-3 py-1">
            Support
          </span>
          <span className="rounded-full border border-signal-amber/25 bg-signal-amber/10 px-3 py-1">
            Résistance
          </span>
        </div>
      </div>

      <div className="mt-5 h-[320px] overflow-hidden rounded-md border border-white/10 bg-black/25 p-2">
        <div className="h-full w-full" ref={containerRef} />
      </div>

      <p className="mt-4 text-sm leading-6 text-white/55">
        Données OHLC mockées : les lignes horizontales montrent des zones de
        support et de résistance fictives, pas des niveaux de trading réels.
      </p>
    </section>
  );
}
