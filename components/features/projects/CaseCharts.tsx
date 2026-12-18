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
          <div key={bar.label}>
            <dt className="mb-1 text-xs text-[var(--ink)]/60">{bar.label}</dt>
            <dd className="flex items-center gap-2">
              {/* 값이 들어갈 자리(4.5rem)를 뺀 폭을 기준으로 비율대로 그린다.
                  배지는 감소를 보여주는 짧은 마지막 막대 옆에 붙으므로 따로 자리를 잡지 않는다 */}
              <span
                aria-hidden="true"
                className={`h-3 min-w-1 shrink-0 rounded-r-[4px] ${last ? "bg-[var(--navy)]" : "bg-[var(--ink)]/20"}`}
                style={{ width: `calc((100% - 4.5rem) * ${bar.value / max})` }}
              />
              <span
                className={`text-sm font-semibold tabular-nums ${last ? "text-[var(--navy)]" : "text-[var(--ink)]/70"}`}
              >
                {bar.display}
              </span>
              {last && chart.change && (
                <span className="rounded-full bg-[var(--navy)] px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap text-white">
                  {chart.change}
                </span>
              )}
            </dd>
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
          <ChartHeader title={chart.title} change={chart.type === "waffle" ? chart.change : undefined} />
          {chart.type === "bars" ? <Bars chart={chart} /> : <Waffle chart={chart} />}
          {chart.note && <figcaption className="mt-3 text-xs text-[var(--ink)]/55">{chart.note}</figcaption>}
        </figure>
      ))}
    </div>
  );
}
