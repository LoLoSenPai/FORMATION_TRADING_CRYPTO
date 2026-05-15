"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ColorType,
  CrosshairMode,
  createChart,
  type AreaData,
  type HistogramData,
  type IChartApi,
  type SeriesMarker,
  type UTCTimestamp
} from "lightweight-charts";

import {
  ChartTooltip,
  formatChartDate,
  formatNumber,
  formatSignedPercent,
  getTooltipPosition,
  hiddenTooltip,
  type ChartTooltipState
} from "@/components/charts/ChartTooltip";

type EquityPoint = AreaData<UTCTimestamp>;
type DrawdownPoint = HistogramData<UTCTimestamp>;

function buildMockBacktestData() {
  const start = Math.floor(Date.UTC(2025, 0, 1) / 1000);
  let equity = 10000;
  let peak = equity;

  const equityCurve: EquityPoint[] = [];
  const drawdowns: DrawdownPoint[] = [];

  for (let index = 0; index < 92; index += 1) {
    const ruleEdge = 38 + Math.sin(index / 5) * 95;
    const losingSequence =
      index > 28 && index < 42 ? -170 + Math.sin(index * 1.3) * 45 : 0;
    const recovery = index > 52 ? 54 : 0;
    const finalChop = index > 72 ? Math.sin(index / 2) * 120 - 18 : 0;

    equity = Math.max(8650, equity + ruleEdge + losingSequence + recovery + finalChop);
    peak = Math.max(peak, equity);

    const time = (start + index * 24 * 60 * 60) as UTCTimestamp;
    const drawdownPercent = ((equity - peak) / peak) * 100;

    equityCurve.push({
      time,
      value: Math.round(equity)
    });

    drawdowns.push({
      time,
      value: Number(drawdownPercent.toFixed(2)),
      color:
        drawdownPercent < -4
          ? "rgba(255, 107, 107, 0.55)"
          : "rgba(244, 201, 93, 0.34)"
    });
  }

  const tradeMarkers: SeriesMarker<UTCTimestamp>[] = [
    {
      time: equityCurve[10].time,
      position: "belowBar",
      color: "#3ee68b",
      shape: "arrowUp",
      text: "Achat règle"
    },
    {
      time: equityCurve[25].time,
      position: "aboveBar",
      color: "#f4c95d",
      shape: "circle",
      text: "Sortie"
    },
    {
      time: equityCurve[36].time,
      position: "belowBar",
      color: "#ff6b6b",
      shape: "arrowDown",
      text: "Drawdown"
    },
    {
      time: equityCurve[55].time,
      position: "belowBar",
      color: "#3ee68b",
      shape: "arrowUp",
      text: "Reprise"
    },
    {
      time: equityCurve[78].time,
      position: "aboveBar",
      color: "#4bd6ff",
      shape: "circle",
      text: "Trade test"
    }
  ];

  return { equityCurve, drawdowns, tradeMarkers };
}

export function BacktestChart() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const [tooltip, setTooltip] = useState<ChartTooltipState>(hiddenTooltip);
  const data = useMemo(buildMockBacktestData, []);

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

    const equitySeries = chart.addAreaSeries({
      topColor: "rgba(62, 230, 139, 0.32)",
      bottomColor: "rgba(62, 230, 139, 0.02)",
      lineColor: "#3ee68b",
      lineWidth: 2,
      priceLineVisible: false,
      title: "Capital simulé"
    });
    const drawdownSeries = chart.addHistogramSeries({
      color: "rgba(255, 107, 107, 0.45)",
      priceFormat: {
        type: "percent",
        precision: 2,
        minMove: 0.01
      },
      priceLineVisible: false,
      priceScaleId: "",
      title: "Drawdown"
    });

    drawdownSeries.priceScale().applyOptions({
      scaleMargins: {
        top: 0.78,
        bottom: 0
      }
    });
    equitySeries.setData(data.equityCurve);
    equitySeries.setMarkers(data.tradeMarkers);
    drawdownSeries.setData(data.drawdowns);
    chart.subscribeCrosshairMove((param) => {
      if (!param.time || !param.point || !containerRef.current) {
        setTooltip(hiddenTooltip);
        return;
      }

      const equity = param.seriesData.get(equitySeries) as EquityPoint | undefined;
      const drawdown = param.seriesData.get(drawdownSeries) as
        | DrawdownPoint
        | undefined;

      if (!equity) {
        setTooltip(hiddenTooltip);
        return;
      }

      const drawdownValue = drawdown?.value ?? 0;
      const position = getTooltipPosition(param.point, containerRef.current);

      setTooltip({
        visible: true,
        ...position,
        title: `Backtest - ${formatChartDate(param.time)}`,
        rows: [
          { label: "Capital simulé", value: formatNumber(equity.value), tone: "green" },
          ...(drawdown
            ? [
                {
                  label: "Drawdown",
                  value: formatSignedPercent(drawdownValue),
                  tone: drawdownValue < -4 ? ("red" as const) : ("amber" as const)
                }
              ]
            : [])
        ],
        note:
          drawdownValue < -4
            ? "Zone de pertes : la stratégie doit rester supportable."
            : "La courbe monte, mais ce n'est qu'une simulation passée."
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
            Backtest fictif : capital simulé
          </h2>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-medium text-white/62">
          <span className="rounded-full border border-signal-green/25 bg-signal-green/10 px-3 py-1">
            Equity curve
          </span>
          <span className="rounded-full border border-signal-red/25 bg-signal-red/10 px-3 py-1">
            Drawdown
          </span>
          <span className="rounded-full border border-signal-amber/25 bg-signal-amber/10 px-3 py-1">
            Trades simulés
          </span>
        </div>
      </div>

      <div className="relative mt-5 h-[340px] overflow-hidden rounded-md border border-white/10 bg-black/25 p-2">
        <div className="h-full w-full" ref={containerRef} />
        <ChartTooltip tooltip={tooltip} />
      </div>

      <p className="mt-4 text-sm leading-6 text-white/55">
        Données mockées pédagogiques : la courbe illustre le test d'une règle sur
        le passé, avec des trades et des phases de drawdown fictifs.
      </p>
    </section>
  );
}
