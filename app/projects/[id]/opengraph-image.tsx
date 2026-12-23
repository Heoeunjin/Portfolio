import { ImageResponse } from "next/og";
import { profile, projects } from "@/data/profile";
import { loadOgFonts, ogBackground, ogColors, ogGlowStyle, ogSize } from "@/lib/og";

export const alt = `${profile.name} 포트폴리오 프로젝트`;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

/** 프로젝트별 공유 이미지: 번호·분류, 프로젝트명, 대표 성과 한 줄, 기간·기술 */
export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index] ?? projects[0];
  const number = `PROJECT ${String(Math.max(index, 0) + 1).padStart(2, "0")}`;
  const summary = project.listSummary ?? project.highlights[0] ?? "";
  const tags = project.cardStack.slice(0, 4);
  const byline = `${profile.name} · ${profile.title}`;

  const fonts = await loadOgFonts(
    [number, project.category, project.title, summary, project.period, byline, ...tags].join(""),
  );

  return new ImageResponse(
    (
      <div
        style={{
          ...ogBackground,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 72px 60px",
          fontFamily: "Noto Sans KR",
          color: ogColors.ink,
        }}
      >
        <div style={ogGlowStyle} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 24 }}>
            <span style={{ fontFamily: "Outfit", fontWeight: 600, letterSpacing: "0.16em", color: ogColors.orange }}>
              {number}
            </span>
            <span style={{ marginLeft: 20, fontWeight: 500, color: ogColors.navy }}>{project.category}</span>
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 30,
              paddingBottom: 30,
              borderBottom: `3px solid ${ogColors.navy}`,
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.25,
              letterSpacing: "-0.02em",
              color: ogColors.navy,
            }}
          >
            {project.title}
          </div>
          <div style={{ display: "flex", marginTop: 30, fontSize: 36, fontWeight: 500, lineHeight: 1.4 }}>{summary}</div>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 24, fontWeight: 500, color: "rgba(22, 24, 29, 0.6)" }}>{project.period}</span>
            <div style={{ display: "flex", marginTop: 16 }}>
              {tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    marginRight: 10,
                    padding: "8px 18px",
                    borderRadius: 999,
                    border: `1.5px solid rgba(23, 53, 110, 0.25)`,
                    background: "rgba(255, 255, 255, 0.7)",
                    fontFamily: "Outfit",
                    fontSize: 22,
                    fontWeight: 600,
                    color: ogColors.navy,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", fontSize: 24, fontWeight: 500, color: ogColors.navy }}>
            <div style={{ width: 12, height: 12, borderRadius: 999, background: ogColors.orange, marginRight: 12 }} />
            {byline}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
