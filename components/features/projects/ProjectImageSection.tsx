import Image from "next/image";
import type { ProjectImage } from "@/data/profile";

interface ProjectImageSectionProps {
  images: ProjectImage[];
}

function ImageCaption({ image }: { image: ProjectImage }) {
  return (
    <div>
      <h3 className="mb-1 text-sm font-semibold text-[var(--ink)]">{image.title}</h3>
      <p className="text-sm leading-relaxed text-[var(--ink)]/70">{image.description}</p>
    </div>
  );
}

export function ProjectImageSection({ images }: ProjectImageSectionProps) {
  // 5장 이상은 세로형 모바일 화면 단계: 작은 카드로 나란히 표시
  if (images.length >= 5) {
    return (
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
        {images.map((image) => (
          <div key={image.src} className="space-y-3">
            <Image
              src={image.src}
              alt={image.title}
              width={image.width ?? 680}
              height={image.height ?? 1360}
              className="block h-auto w-full rounded-[10px] md:rounded-xl shadow-[0_12px_30px_-14px_rgba(23,53,110,0.35)]"
              sizes="(max-width: 640px) 50vw, 20vw"
            />
            <ImageCaption image={image} />
          </div>
        ))}
      </div>
    );
  }

  // 데스크톱 화면: 첫 장은 크게, 나머지는 2열. 원본 비율 그대로 여백 없이 표시
  return (
    <div className="grid gap-x-6 gap-y-10 md:grid-cols-2">
      {images.map((image, index) => {
        // 첫 장과, 2열에서 혼자 남는 마지막 장은 전체 폭으로 표시
        const lastAlone = index === images.length - 1 && (images.length - 1) % 2 === 1;
        const featured = index === 0 || lastAlone;
        return (
          <figure key={image.src} className={`space-y-4 ${featured ? "md:col-span-2" : ""}`}>
            <div className="overflow-hidden rounded-[10px] border border-[var(--navy)]/10 bg-white md:rounded-2xl shadow-[0_18px_40px_-18px_rgba(23,53,110,0.35)]">
              <Image
                src={image.src}
                alt={image.title}
                width={image.width ?? 1600}
                height={image.height ?? 900}
                // 2열 이미지는 16:9로 높이를 맞추고 위쪽 기준으로 자름
                className={
                  featured ? "block h-auto w-full" : "block aspect-[16/9] h-auto w-full object-cover object-top"
                }
                sizes={featured ? "(max-width: 768px) 100vw, 1100px" : "(max-width: 768px) 100vw, 550px"}
              />
            </div>
            <figcaption>
              <ImageCaption image={image} />
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
