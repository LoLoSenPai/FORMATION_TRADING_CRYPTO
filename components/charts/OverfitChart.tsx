"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ColorType,
  CrosshairMode,
  LineStyle,
  createChart,
  type HistogramData,
  type IChartApi,
  type LineData,
  type SeriesMarker,
  type UTCTimestamp
} from "lightweight-charts";

import {
  ChartTooltip,
  formatChartDate,
  formatNumber,
  getTooltipPosition,
  hiddenTooltip,
  type ChartTooltipRow,
  type ChartTooltipState
} from "@/components/charts/ChartTooltip";

type PerformancePoint = LineData<UTCTimestamp>;
type GapPoint = HistogramData<UTCTimestamp>;

function buildMockOverfitData() {
  const start = Math.floor(Date.UTC(2025, 2, 1) / 1000);
  const splitIndex = 56;

  const backtest: PerformancePoint[] = [];
  const test: PerformancePoint[] = [];
  const gap: GapPoint[] = [];

  for (let index = 0; index < 92; index += 1) {
    const time = (start + index * 24 * 60 * 60) as UTCTimestamp;
    const optimizedValue = Math.round(
      100 + index * 1.45 + Math.sin(index / 4) * 3.4 + (index > 22 ? index * 0.34 : 0)
    );

    if (index <= splitIndex) {
      backtest.push({
        time,
        value: optimizedValue
      });
    }

    if (index >= splitIndex) {
      const testIndex = index - splitIndex;
      const testValue = Math.round(
        optimizedValue - testIndex * 3.15 - Math.max(0, testIndex - 16) * 1.2
      );

      test.push({
        time,
        value: testValue
      });

      gap.push({
        time,
        value: Math.max(0, optimizedValue - testValue),
        color:
          testIndex > 14 ? "rgba(255, 107, 107, 0.55)" : "rgba(244, 201, 93, 0.35)"
      });
    }
  }

  const expected: PerformancePoint[] = Array.from({ length: 92 }, (_, index) => ({
    time: (start + index * 24 * 60 * 60) as UTCTimestamp,
    value: Math.round(100 + index * 0.72 + Math.sin(index / 7) * 2.2)
  }));

  const markers: SeriesMarker<UTCTimestamp>[] = [
    {
      time: backtest[splitIndex].time,
      position: "aboveBar",
      color: "#f4c95d",
      shape: "circle",
      text: "Séparation"
    },
    {
      time: test[18].time,
      position: "belowBar",
      color: "#ff6b6b",
      shape: "arrowDown",
      text: "Décrochage"
    }
  ];

  return { backtest, test, expected, gap, markers };
}

export function OverfitChart() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const [tooltip, setTooltip] = useState<ChartTooltipState>(hiddenTooltip);
  const data = useMemo(buildMockOverfitData, []);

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
          bottom: 0.26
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

    const expectedSeries = chart.addLineSeries({
      color: "rgba(255, 255, 255, 0.38)",
      lineWidth: 2,
      lineStyle: LineStyle.Dotted,
      priceLineVisible: false,
      title: "Référence prudente"
    });
    const backtestSeries = chart.addLineSeries({
      color: "#4bd6ff",
      lineWidth: 3,
      priceLineVisible: false,
      title: "Backtest optimisé"
    });
    const testSeries = chart.addLineSeries({
      color: "#ff6b6b",
      lineWidth: 3,
      priceLineVisible: false,
      title: "Test hors échantillon"
    });
    const gapSeries = chart.addHistogramSeries({
      color: "rgba(255, 107, 107, 0.42)",
      priceLineVisible: false,
      priceScaleId: "",
      title: "Écart overfit"
    });

    gapSeries.priceScale().applyOptions({
      scaleMargins: {
        top: 0.78,
        bottom: 0
      }
    });
    expectedSeries.setData(data.expected);
    backtestSeries.setData(data.backtest);
    backtestSeries.setMarkers(data.markers);
    testSeries.setData(data.test);
    gapSeries.setData(data.gap);
    chart.subscribeCrosshairMove((param) => {
      if (!param.time || !param.point || !containerRef.current) {
        setTooltip(hiddenTooltip);
        return;
      }

      const expected = param.seriesData.get(expectedSeries) as
        | PerformancePoint
        | undefined;
      const backtest = param.seriesData.get(backtestSeries) as
        | PerformancePoint
        | undefined;
      const test = param.seriesData.get(testSeries) as PerformancePoint | undefined;
      const gap = param.seriesData.get(gapSeries) as GapPoint | undefined;
      const rows: ChartTooltipRow[] = [];

      if (backtest) {
        rows.push({
          label: "Backtest optimisé",
          value: formatNumber(backtest.value),
          tone: "cyan"
        });
      }

      if (test) {
        rows.push({
          label: "Test hors échantillon",
          value: formatNumber(test.value),
          tone: "red"
        });
      }

      if (expected) {
        rows.push({
          label: "Référence prudente",
          value: formatNumber(expected.value),
          tone: "muted"
        });
      }

      if (gap) {
        rows.push({
          label: "Écart",
          value: formatNumber(gap.value),
          tone: gap.value > 10 ? "red" : "amber"
        });
      }

      if (rows.length === 0) {
        setTooltip(hiddenTooltip);
        return;
      }

      const position = getTooltipPosition(param.point, containerRef.current);

      setTooltip({
        visible: true,
        ...position,
        title: `Overfit - ${formatChartDate(param.time)}`,
        rows,
        note:
          (gap?.value ?? 0) > 10
            ? "Le test décroche : la règle était probablement trop optimisée."
            : "Avant la séparation, la courbe peut sembler propre."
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
            Overfit : backtest optimisé, test fragile
          </h2>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-medium text-white/62">
          <span className="rounded-full border border-signal-cyan/25 bg-signal-cyan/10 px-3 py-1">
            Backtest
          </span>
          <span className="rounded-full border border-signal-red/25 bg-signal-red/10 px-3 py-1">
            Test
          </span>
          <span className="rounded-full border border-signal-amber/25 bg-signal-amber/10 px-3 py-1">
            Overfit
          </span>
        </div>
      </div>

      <div className="relative mt-5 h-[340px] overflow-hidden rounded-md border border-white/10 bg-black/25 p-2">
        <div className="h-full w-full" ref={containerRef} />
        <ChartTooltip tooltip={tooltip} />
      </div>

      <p className="mt-4 text-sm leading-6 text-white/55">
        Données mockées pédagogiques : la performance optimisée sur le backtest
        décroche en test hors échantillon, ce qui illustre un risque d'overfit.
      </p>
    </section>
  );
}
