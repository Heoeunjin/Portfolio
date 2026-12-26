/**
 * 문구 안의 **…** 부분만 진한 색·중간 굵기로 살짝 강조한다.
 * 주변 문장은 부모의 흐린 글자색을 그대로 따른다.
 */
export function EmphasisText({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <strong key={index} className="font-medium text-[var(--ink)]">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}
