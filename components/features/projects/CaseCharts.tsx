import { Fragment } from "react";
import type { BarChart, CaseChart, SlopeChart } from "@/data/profile";

function ChartHeader({ title }: { title: string }) {
  return <p className="mb-4 text-xs font-semibold text-[var(--navy)]/70">{title}</p>;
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

// 점 그래프 좌표계 (viewBox 250×100). 그림 영역 비율을 고정해 화살표가 찌그러지지 않게 한다.
const SLOPE = { width: 250, height: 100, x1: 50, x2: 200, top: 14, bottom: 90 };

function Slope({ chart }: { chart: SlopeChart }) {
  const { width, height, x1, x2, top, bottom } = SLOPE;
  const max = Math.max(chart.before.value, chart.after.value);
  const toY = (value: number) => bottom - (value / max) * (bottom - top);
  const y1 = toY(chart.before.value);
  const y2 = toY(chart.after.value);

  // 점 가장자리에서 시작해 개선 후 점 바로 앞에서 화살촉이 끝나게 한다
  const length = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / length;
  const uy = (y2 - y1) / length;
  const tipX = x2 - ux * 8;
  const tipY = y2 - uy * 8;
  const head = 7;
  const spread = 3.5;
  const arrowHead = [
    [tipX, tipY],
    [tipX - ux * head - uy * spread, tipY - uy * head + ux * spread],
    [tipX - ux * head + uy * spread, tipY - uy * head - ux * spread],
  ]
    .map((point) => point.join(","))
    .join(" ");

  const percentX = (x: number) => `${(x / width) * 100}%`;
  const percentY = (y: number) => `${(y / height) * 100}%`;

  return (
    <div
      role="img"
      aria-label={`${chart.title}: ${chart.before.label} ${chart.before.display}에서 ${chart.after.label} ${chart.after.display}${
        chart.change ? `, ${chart.change}` : ""
      }`}
    >
      <div className="relative aspect-[5/2]">
        <svg viewBox={`0 0 ${width} ${height}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
          {[0, 0.5, 1].map((ratio) => (
            <line
              key={ratio}
              x1={0}
              x2={width}
              y1={toY(max * ratio)}
              y2={toY(max * ratio)}
              stroke="var(--ink)"
              strokeOpacity={ratio === 0 ? 0.2 : 0.08}
              strokeWidth={1}
            />
          ))}
          <line
            x1={x1 + ux * 7}
            y1={y1 + uy * 7}
            x2={tipX - ux * head * 0.6}
            y2={tipY - uy * head * 0.6}
            stroke="var(--navy)"
            strokeWidth={1.75}
            strokeDasharray="4 3"
          />
          <polygon points={arrowHead} fill="var(--navy)" />
          <circle cx={x1} cy={y1} r={4.5} fill="#b8bcc6" stroke="white" strokeWidth={2} />
          <circle cx={x2} cy={y2} r={5} fill="var(--navy)" stroke="white" strokeWidth={2} />
        </svg>
        <span
          className="absolute translate-x-[calc(-100%-14px)] -translate-y-1/2 bg-white px-0.5 text-sm font-semibold whitespace-nowrap text-[var(--ink)]/70 tabular-nums"
          style={{ left: percentX(x1), top: percentY(y1) }}
        >
          {chart.before.display}
        </span>
        <span
          className="absolute translate-x-3.5 -translate-y-1/2 bg-white px-0.5 text-sm font-semibold whitespace-nowrap text-[var(--navy)] tabular-nums"
          style={{ left: percentX(x2), top: percentY(y2) }}
        >
          {chart.after.display}
        </span>
        {chart.change && (
          // 내려가는 화살표의 오른쪽 위 빈 공간에 둔다
          <span
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--navy)] px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap text-white"
            style={{ left: "62%", top: "24%" }}
          >
            {chart.change}
          </span>
        )}
      </div>
      <div className="relative mt-1 h-4 text-xs text-[var(--ink)]/60">
        <span className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: percentX(x1) }}>
          {chart.before.label}
        </span>
        <span className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: percentX(x2) }}>
          {chart.after.label}
        </span>
      </div>
    </div>
  );
}

export function CaseCharts({ charts }: { charts: CaseChart[] }) {
  return (
    <div className="grid content-start gap-3">
      {charts.map((chart) => (
        <figure key={chart.title} className="rounded-[10px] border border-[var(--ink)]/10 bg-white p-5 md:rounded-xl">
          <ChartHeader title={chart.title} />
          {chart.type === "bars" ? <Bars chart={chart} /> : <Slope chart={chart} />}
          {chart.note && <figcaption className="mt-3 text-xs text-[var(--ink)]/65">{chart.note}</figcaption>}
        </figure>
      ))}
    </div>
  );
}
