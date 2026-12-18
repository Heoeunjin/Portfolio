import { Fragment } from "react";
import type { BarChart, CaseChart, WaffleChart } from "@/data/profile";

function ChartHeader({ title, change }: { title: string; change?: string }) {
  return (
    <div className="mb-4 flex items-start justify-between gap-3">
      <p className="text-xs font-semibold text-[var(--navy)]/70">{title}</p>
      {change && (
        <p className="shrink-0 font-[family-name:var(--font-display)] text-3xl leading-none font-semibold tracking-tight text-[var(--navy)]">
          {change}
        </p>
      )}
    </div>
  );
}

function Bars({ chart }: { chart: BarChart }) {
  const max = Math.max(...chart.bars.map((bar) => bar.value));
  return (
    // 막대 칸(1fr)과 값 칸(가장 긴 값 폭)으로 나눠, 가장 긴 막대의 값이 카드 오른쪽 여백에 맞춰 끝나게 한다.
    // 마지막(강조) 막대는 값과 배지를 막대 바로 옆에 붙인다. 감소를 보여주는 짧은 막대라 남는 자리에 들어간다.
    <dl className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3">
      {chart.bars.map((bar, index) => {
        const last = index === chart.bars.length - 1;
        const value = (
          <span
            className={`text-sm font-semibold whitespace-nowrap tabular-nums ${
              last ? "text-[var(--navy)]" : "text-[var(--ink)]/70"
            }`}
          >
            {bar.display}
          </span>
        );
        return (
          <Fragment key={bar.label}>
            <dt className={`col-span-2 mb-1 text-xs text-[var(--ink)]/60 ${index > 0 ? "mt-3" : ""}`}>{bar.label}</dt>
            <dd className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`h-3 shrink-0 ${
                  // 아주 짧은 막대는 끝을 둥글리면 반원처럼 보여서 작은 사각형으로 그린다
                  bar.value / max < 0.03 ? "w-1.5 rounded-[1px]" : "rounded-r-[4px]"
                } ${last ? "bg-[var(--navy)]" : "bg-[var(--ink)]/20"}`}
                style={bar.value / max < 0.03 ? undefined : { width: `${(bar.value / max) * 100}%` }}
              />
              {last && value}
              {last && chart.change && (
                <span className="rounded-full bg-[var(--navy)] px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap text-white">
                  {chart.change}
                </span>
              )}
            </dd>
            {!last && <dd className="text-right">{value}</dd>}
          </Fragment>
        );
      })}
    </dl>
  );
}

function Waffle({ chart }: { chart: WaffleChart }) {
  return (
    <>
      <div
        role="img"
        aria-label={`${chart.title} ${chart.total}회 중 ${chart.highlightedLabel}`}
        className="grid grid-cols-15 gap-[3px]"
      >
        {Array.from({ length: chart.total }, (_, index) => (
          <span
            key={index}
            className={`aspect-square rounded-[2px] ${
              index < chart.highlighted ? "bg-[var(--orange)]" : "bg-[var(--ink)]/12"
            }`}
          />
        ))}
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--ink)]/70">
        <li className="flex items-center gap-1.5">
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-[2px] bg-[var(--orange)]" />
          {chart.highlightedLabel}
        </li>
        <li className="flex items-center gap-1.5">
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-[2px] bg-[var(--ink)]/12" />
          {chart.restLabel}
        </li>
      </ul>
    </>
  );
}

export function CaseCharts({ charts }: { charts: CaseChart[] }) {
  return (
    <div className="grid content-start gap-3">
      {charts.map((chart) => (
        <figure key={chart.title} className="rounded-xl border border-[var(--ink)]/10 bg-white p-5">
          <ChartHeader title={chart.title} change={chart.type === "waffle" ? chart.change : undefined} />
          {chart.type === "bars" ? <Bars chart={chart} /> : <Waffle chart={chart} />}
          {chart.note && <figcaption className="mt-3 text-xs text-[var(--ink)]/55">{chart.note}</figcaption>}
        </figure>
      ))}
    </div>
  );
}
