import Image from "next/image";
import type { ProjectImage } from "@/data/profile";

interface ProjectImageSectionProps {
  images: ProjectImage[];
}

export function ProjectImageSection({ images }: ProjectImageSectionProps) {
  // 5장 이상은 세로형 모바일 화면 단계, 그 외는 가로형 데스크톱 화면
  const isMobileFlow = images.length >= 5;
  const gridCols = isMobileFlow
    ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
    : images.length === 1
      ? "grid-cols-1"
      : "md:grid-cols-2";
  const imageBox = isMobileFlow ? "h-72 md:h-80" : "aspect-[16/9]";
  const imageSizes = isMobileFlow
    ? "(max-width: 640px) 50vw, 20vw"
    : images.length === 1
      ? "(max-width: 768px) 100vw, 80vw"
      : "(max-width: 768px) 100vw, 50vw";

  return (
    <div className={`grid gap-6 ${gridCols}`}>
      {images.map((image, index) => (
        <div key={index} className="space-y-3">
          <div
            className={`relative overflow-hidden rounded-2xl border border-white bg-white/80 shadow-sm ${imageBox}`}
          >
            <Image
              src={image.src}
              alt={image.title}
              fill
              className="object-contain p-3"
              sizes={imageSizes}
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
