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
type VolumePoint = HistogramData<UTCTimestamp>;

function buildMockVolumeData() {
  const start = Math.floor(Date.UTC(2025, 6, 1) / 1000);
  let previousClose = 2920;

  const candles: CandlePoint[] = [];
  const volume: VolumePoint[] = [];

  for (let index = 0; index < 78; index += 1) {
    const breakoutWindow = index > 42 && index < 55;
    const fadeWindow = index >= 55;
    const open = previousClose;
    const range = Math.sin(index / 3) * 9 + Math.cos(index / 5) * 5;
    const breakout = breakoutWindow ? 24 + (index - 42) * 2.8 : 0;
    const pullback = fadeWindow ? Math.sin(index / 2) * 16 - 6 : 0;
    const close = Math.round(open + range + breakout + pullback);
    const wick = 18 + Math.abs(Math.cos(index / 2.4)) * 17;
    const high = Math.round(Math.max(open, close) + wick);
    const low = Math.round(Math.min(open, close) - wick * 0.82);
    const baseVolume = 950 + Math.sin(index / 4) * 160;
    const breakoutVolume = breakoutWindow ? 650 + (index - 42) * 90 : 0;
    const lateSpike = index === 58 ? 3200 : index === 61 ? 2400 : 0;
    const value = Math.round(baseVolume + breakoutVolume + lateSpike);
    const isUp = close >= open;

    candles.push({
      time: (start + index * 24 * 60 * 60) as UTCTimestamp,
      open,
      high,
      low,
      close
    });

    volume.push({
      time: (start + index * 24 * 60 * 60) as UTCTimestamp,
      value,
      color: isUp ? "rgba(62, 230, 139, 0.45)" : "rgba(255, 107, 107, 0.45)"
    });

    previousClose = close;
  }

  return { candles, volume };
}

export function VolumeChart() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const [tooltip, setTooltip] = useState<ChartTooltipState>(hiddenTooltip);
  const data = useMemo(buildMockVolumeData, []);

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
      title: "ETH mock"
    });
    const volumeSeries = chart.addHistogramSeries({
      color: "rgba(75, 214, 255, 0.35)",
      priceFormat: {
        type: "volume"
      },
      priceLineVisible: false,
      priceScaleId: "",
      title: "Volume"
    });

    volumeSeries.priceScale().applyOptions({
      scaleMargins: {
        top: 0.78,
        bottom: 0
      }
    });
    candleSeries.setData(data.candles);
    volumeSeries.setData(data.volume);
    chart.subscribeCrosshairMove((param) => {
      if (!param.time || !param.point || !containerRef.current) {
        setTooltip(hiddenTooltip);
        return;
      }

      const candle = param.seriesData.get(candleSeries) as CandlePoint | undefined;
      const volumePoint = param.seriesData.get(volumeSeries) as VolumePoint | undefined;

      if (!candle) {
        setTooltip(hiddenTooltip);
        return;
      }

      const position = getTooltipPosition(param.point, containerRef.current);
      const volumeTone = candle.close >= candle.open ? "green" : "red";
      const highVolume = (volumePoint?.value ?? 0) > 1900;

      setTooltip({
        visible: true,
        ...position,
        title: `ETH - ${formatChartDate(param.time)}`,
        rows: [
          ...buildCandleRows(candle),
          ...(volumePoint
            ? [
                {
                  label: "Volume",
                  value: formatNumber(volumePoint.value),
                  tone: volumeTone as "green" | "red"
                }
              ]
            : [])
        ],
        note: highVolume
          ? "Volume élevé : la cassure attire plus d'activité, sans garantir la suite."
          : "Volume modéré : le mouvement reste à confirmer."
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
            ETH fictif : cassure avec volume
          </h2>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-medium text-white/62">
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1">
            Bougies ETH
          </span>
          <span className="rounded-full border border-signal-green/25 bg-signal-green/10 px-3 py-1">
            Volume acheteur
          </span>
          <span className="rounded-full border border-signal-red/25 bg-signal-red/10 px-3 py-1">
            Volume vendeur
          </span>
        </div>
      </div>

      <div className="relative mt-5 h-[340px] overflow-hidden rounded-md border border-white/10 bg-black/25 p-2">
        <div className="h-full w-full" ref={containerRef} />
        <ChartTooltip tooltip={tooltip} />
      </div>

      <p className="mt-4 text-sm leading-6 text-white/55">
        Données OHLCV mockées : les barres du bas montrent l'activité échangée,
        pas une garantie que le mouvement continue.
      </p>
    </section>
  );
}
