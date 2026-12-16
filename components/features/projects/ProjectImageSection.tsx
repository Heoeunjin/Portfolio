import Image from "next/image";
import type { ProjectImage } from "@/data/profile";

interface ProjectImageSectionProps {
  images: ProjectImage[];
}

export function ProjectImageSection({ images }: ProjectImageSectionProps) {
  // 이미지 개수에 따라 그리드 컬럼 수 결정
  const gridCols =
    images.length >= 4
      ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
      : images.length === 3
        ? "md:grid-cols-3"
        : images.length === 2
          ? "md:grid-cols-2"
          : "md:grid-cols-1";

  // 스크린샷은 크롭되면 아쉬우니, contain + 높이 고정으로 “보고서/비교” 느낌을 살림
  const imageHeight =
    images.length >= 4
      ? "h-72 md:h-80"
      : images.length === 2
      ? "h-80 md:h-[420px]"
      : images.length === 3
        ? "h-64 md:h-72"
        : "h-80 md:h-[420px]";

  return (
    <div className={`grid gap-6 ${gridCols}`}>
      {images.map((image, index) => (
        <div key={index} className="space-y-3">
          <div
            className={`relative overflow-hidden rounded-2xl border border-white bg-white/80 shadow-sm ${imageHeight}`}
          >
            <Image
              src={image.src}
              alt={image.title}
              fill
              className="object-contain p-3"
              sizes={
                images.length >= 4
                  ? "(max-width: 640px) 50vw, 20vw"
                  : images.length === 2
                  ? "(max-width: 768px) 100vw, 50vw"
                  : images.length === 3
                    ? "(max-width: 768px) 100vw, 33vw"
                    : "(max-width: 768px) 100vw, 80vw"
              }
            />
          </div>
          <div>
            <h3 className="mb-1 text-sm font-semibold text-[var(--ink)]">
              {image.title}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--ink)]/70">
              {image.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
