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
  formatFundingPercent,
  getTooltipPosition,
  hiddenTooltip,
  type ChartTooltipState
} from "@/components/charts/ChartTooltip";

type CandlePoint = CandlestickData<UTCTimestamp>;
type FundingPoint = HistogramData<UTCTimestamp>;

function buildMockFundingData() {
  const start = Math.floor(Date.UTC(2025, 8, 1) / 1000);
  let previousClose = 58400;

  const candles: CandlePoint[] = [];
  const funding: FundingPoint[] = [];

  for (let index = 0; index < 84; index += 1) {
    const squeeze = index > 30 && index < 48 ? Math.sin(index / 2) * 620 : 0;
    const trend = index * 78;
    const pullback = index > 58 ? Math.sin(index / 2.5) * 680 - (index - 58) * 46 : 0;
    const open = previousClose;
    const targetClose =
      58400 + trend + Math.sin(index / 4) * 520 + squeeze + pullback;
    const close = Math.round(open + (targetClose - open) * 0.45);
    const wick = 260 + Math.abs(Math.sin(index / 2.1)) * 330;
    const high = Math.round(Math.max(open, close) + wick);
    const low = Math.round(Math.min(open, close) - wick * 0.8);
    const fundingValue =
      Math.sin(index / 5) * 0.018 +
      (index > 34 && index < 52 ? 0.018 : 0) -
      (index > 62 ? 0.014 : 0);

    candles.push({
      time: (start + index * 24 * 60 * 60) as UTCTimestamp,
      open,
      high,
      low,
      close
    });

    funding.push({
      time: (start + index * 24 * 60 * 60) as UTCTimestamp,
      value: Number(fundingValue.toFixed(4)),
      color: fundingValue >= 0 ? "rgba(62, 230, 139, 0.55)" : "rgba(255, 107, 107, 0.55)"
    });

    previousClose = close;
  }

  return { candles, funding };
}

export function FundingChart() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const [tooltip, setTooltip] = useState<ChartTooltipState>(hiddenTooltip);
  const data = useMemo(buildMockFundingData, []);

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
    const fundingSeries = chart.addHistogramSeries({
      color: "rgba(75, 214, 255, 0.35)",
      priceFormat: {
        type: "percent",
        precision: 4,
        minMove: 0.0001
      },
      priceLineVisible: false,
      priceScaleId: "",
      title: "Funding"
    });

    fundingSeries.priceScale().applyOptions({
      scaleMargins: {
        top: 0.78,
        bottom: 0
      }
    });
    candleSeries.setData(data.candles);
    fundingSeries.setData(data.funding);
    chart.subscribeCrosshairMove((param) => {
      if (!param.time || !param.point || !containerRef.current) {
        setTooltip(hiddenTooltip);
        return;
      }

      const candle = param.seriesData.get(candleSeries) as CandlePoint | undefined;
      const funding = param.seriesData.get(fundingSeries) as FundingPoint | undefined;

      if (!candle) {
        setTooltip(hiddenTooltip);
        return;
      }

      const fundingValue = funding?.value ?? 0;
      const position = getTooltipPosition(param.point, containerRef.current);

      setTooltip({
        visible: true,
        ...position,
        title: `BTC perp - ${formatChartDate(param.time)}`,
        rows: [
          ...buildCandleRows(candle),
          ...(funding
            ? [
                {
                  label: "Funding",
                  value: formatFundingPercent(fundingValue),
                  tone: fundingValue >= 0 ? ("green" as const) : ("red" as const)
                }
              ]
            : [])
        ],
        note:
          Math.abs(fundingValue) > 0.025
            ? "Funding élevé : le marché dérivé est plus déséquilibré."
            : "Funding modéré : sentiment dérivé moins extrême."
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
            BTC perp fictif : prix et funding
          </h2>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-medium text-white/62">
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1">
            Bougies BTC
          </span>
          <span className="rounded-full border border-signal-green/25 bg-signal-green/10 px-3 py-1">
            Funding positif
          </span>
          <span className="rounded-full border border-signal-red/25 bg-signal-red/10 px-3 py-1">
            Funding négatif
          </span>
        </div>
      </div>

      <div className="relative mt-5 h-[340px] overflow-hidden rounded-md border border-white/10 bg-black/25 p-2">
        <div className="h-full w-full" ref={containerRef} />
        <ChartTooltip tooltip={tooltip} />
      </div>

      <p className="mt-4 text-sm leading-6 text-white/55">
        Données mockées : le funding indique le coût fictif du perp, pas une
        entrée automatique.
      </p>
    </section>
  );
}
