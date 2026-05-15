"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ColorType,
  CrosshairMode,
  LineStyle,
  createChart,
  type CandlestickData,
  type IChartApi,
  type UTCTimestamp
} from "lightweight-charts";

import {
  buildCandleRows,
  ChartTooltip,
  formatChartDate,
  formatPrice,
  formatSignedPercent,
  getTooltipPosition,
  hiddenTooltip,
  type ChartTooltipState
} from "@/components/charts/ChartTooltip";

type CandlePoint = CandlestickData<UTCTimestamp>;

const ENTRY_PRICE = 61800;
const STOP_PRICE = 60400;
const TARGET_PRICE = 64800;

function buildMockRiskManagementData() {
  const start = Math.floor(Date.UTC(2025, 11, 1) / 1000);
  let previousClose = 60900;

  return Array.from({ length: 78 }, (_, index) => {
    const setupDrift = index < 28 ? index * 36 : 1000;
    const entryRetest = index > 28 && index < 42 ? Math.sin((index - 28) / 2.2) * 520 : 0;
    const expansion = index >= 42 ? (index - 42) * 118 : 0;
    const latePause = index > 62 ? Math.sin(index / 2.6) * 430 - (index - 62) * 24 : 0;
    const open = previousClose;
    const targetClose =
      60900 +
      setupDrift +
      entryRetest +
      expansion +
      latePause +
      Math.sin(index / 4) * 380;
    const close = Math.round(open + (targetClose - open) * 0.48);
    const wick = 260 + Math.abs(Math.cos(index / 2.3)) * 320;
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

export function RiskManagementChart() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const [tooltip, setTooltip] = useState<ChartTooltipState>(hiddenTooltip);
  const candles = useMemo(buildMockRiskManagementData, []);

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
      price: ENTRY_PRICE,
      color: "#4bd6ff",
      lineWidth: 3,
      lineStyle: LineStyle.Solid,
      axisLabelVisible: true,
      title: "Entrée"
    });
    candleSeries.createPriceLine({
      price: STOP_PRICE,
      color: "#ff6b6b",
      lineWidth: 3,
      lineStyle: LineStyle.Dashed,
      axisLabelVisible: true,
      title: "Stop"
    });
    candleSeries.createPriceLine({
      price: TARGET_PRICE,
      color: "#3ee68b",
      lineWidth: 3,
      lineStyle: LineStyle.Solid,
      axisLabelVisible: true,
      title: "Objectif"
    });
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

      const risk = ((ENTRY_PRICE - STOP_PRICE) / ENTRY_PRICE) * 100;
      const reward = ((TARGET_PRICE - ENTRY_PRICE) / ENTRY_PRICE) * 100;
      const position = getTooltipPosition(param.point, containerRef.current);

      setTooltip({
        visible: true,
        ...position,
        title: `BTC - ${formatChartDate(param.time)}`,
        rows: [
          ...buildCandleRows(candle),
          { label: "Entrée", value: formatPrice(ENTRY_PRICE), tone: "cyan" },
          { label: "Stop", value: formatPrice(STOP_PRICE), tone: "red" },
          { label: "Objectif", value: formatPrice(TARGET_PRICE), tone: "green" },
          { label: "Risque", value: formatSignedPercent(-risk), tone: "red" },
          { label: "Potentiel", value: formatSignedPercent(reward), tone: "green" }
        ],
        note: "Plan fictif : l'invalidation est définie avant l'objectif."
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
            BTC fictif : plan risque / rendement
          </h2>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-medium text-white/62">
          <span className="rounded-full border border-signal-cyan/25 bg-signal-cyan/10 px-3 py-1">
            Entrée
          </span>
          <span className="rounded-full border border-signal-red/25 bg-signal-red/10 px-3 py-1">
            Stop
          </span>
          <span className="rounded-full border border-signal-green/25 bg-signal-green/10 px-3 py-1">
            Objectif
          </span>
        </div>
      </div>

      <div className="relative mt-5 h-[320px] overflow-hidden rounded-md border border-white/10 bg-black/25 p-2">
        <div className="h-full w-full" ref={containerRef} />
        <ChartTooltip tooltip={tooltip} />
      </div>

      <p className="mt-4 text-sm leading-6 text-white/55">
        Données mockées pédagogiques : les lignes horizontales représentent une
        entrée, un stop et un objectif fictifs pour illustrer le ratio
        risque/rendement.
      </p>
    </section>
  );
}
