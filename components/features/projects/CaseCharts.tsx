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
    <dl className="space-y-3">
      {chart.bars.map((bar, index) => {
        const last = index === chart.bars.length - 1;
        return (
          <div key={bar.label} className="grid grid-cols-[5.5rem_minmax(0,1fr)_3.5rem] items-center gap-3">
            <dt className="text-xs text-[var(--ink)]/60">{bar.label}</dt>
            <dd className="h-3" aria-hidden="true">
              <div
                className={`h-full min-w-1 rounded-r-[4px] ${last ? "bg-[var(--navy)]" : "bg-[var(--ink)]/20"}`}
                style={{ width: `${(bar.value / max) * 100}%` }}
              />
            </dd>
            <dd className="text-right text-sm font-semibold text-[var(--ink)] tabular-nums">{bar.display}</dd>
          </div>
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
          <ChartHeader title={chart.title} change={chart.change} />
          {chart.type === "bars" ? <Bars chart={chart} /> : <Waffle chart={chart} />}
          {chart.note && <figcaption className="mt-3 text-xs text-[var(--ink)]/55">{chart.note}</figcaption>}
        </figure>
      ))}
    </div>
  );
}
