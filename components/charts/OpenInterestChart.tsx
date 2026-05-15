"use client";

import { useEffect, useMemo, useRef } from "react";
import {
  ColorType,
  CrosshairMode,
  createChart,
  type CandlestickData,
  type IChartApi,
  type LineData,
  type UTCTimestamp
} from "lightweight-charts";

type CandlePoint = CandlestickData<UTCTimestamp>;
type OpenInterestPoint = LineData<UTCTimestamp>;

function buildMockOpenInterestData() {
  const start = Math.floor(Date.UTC(2025, 10, 1) / 1000);
  let previousClose = 63800;

  const candles: CandlePoint[] = [];
  const openInterest: OpenInterestPoint[] = [];

  for (let index = 0; index < 82; index += 1) {
    const accumulation = index < 36 ? index * 64 : 2300;
    const flush = index > 48 && index < 58 ? -(index - 48) * 360 : 0;
    const rebuild = index >= 58 ? (index - 58) * 132 : 0;
    const close = Math.round(
      63800 + accumulation + flush + rebuild + Math.sin(index / 3.2) * 620
    );
    const open = Math.round(previousClose + Math.sin(index * 1.1) * 210);
    const wick = 280 + Math.abs(Math.cos(index / 2.2)) * 360;
    const high = Math.round(Math.max(open, close) + wick);
    const low = Math.round(Math.min(open, close) - wick * 0.82);
    const oiValue = Math.round(
      14200 +
        index * 58 +
        Math.sin(index / 4) * 520 +
        (index > 34 && index < 49 ? (index - 34) * 190 : 0) -
        (index > 49 && index < 60 ? (index - 49) * 420 : 0) +
        (index >= 60 ? (index - 60) * 115 : 0)
    );

    candles.push({
      time: (start + index * 24 * 60 * 60) as UTCTimestamp,
      open,
      high,
      low,
      close
    });

    openInterest.push({
      time: (start + index * 24 * 60 * 60) as UTCTimestamp,
      value: oiValue
    });

    previousClose = close;
  }

  return { candles, openInterest };
}

export function OpenInterestChart() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const data = useMemo(buildMockOpenInterestData, []);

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
      leftPriceScale: {
        visible: true,
        borderColor: "rgba(255,255,255,0.12)",
        scaleMargins: {
          top: 0.18,
          bottom: 0.18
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
    const openInterestSeries = chart.addLineSeries({
      color: "#4bd6ff",
      lineWidth: 2,
      priceFormat: {
        type: "volume"
      },
      priceLineVisible: false,
      priceScaleId: "left",
      title: "Open Interest"
    });

    candleSeries.setData(data.candles);
    openInterestSeries.setData(data.openInterest);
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
            BTC perp fictif : prix et open interest
          </h2>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-medium text-white/62">
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1">
            Bougies BTC
          </span>
          <span className="rounded-full border border-signal-cyan/25 bg-signal-cyan/10 px-3 py-1">
            Open Interest
          </span>
          <span className="rounded-full border border-signal-amber/25 bg-signal-amber/10 px-3 py-1">
            Levier marché
          </span>
        </div>
      </div>

      <div className="mt-5 h-[320px] overflow-hidden rounded-md border border-white/10 bg-black/25 p-2">
        <div className="h-full w-full" ref={containerRef} />
      </div>

      <p className="mt-4 text-sm leading-6 text-white/55">
        Données mockées : la ligne suit l'engagement fictif ouvert sur le perp.
      </p>
    </section>
  );
}
