interface ProjectResultProps {
  result: string;
}

export function ProjectResult({ result }: ProjectResultProps) {
  return (
    <div className="panel">
      <h2 className="mb-4 text-sm font-semibold tracking-[0.16em] text-[var(--navy)] uppercase">
        결과 / 의미
      </h2>
      <p className="text-sm leading-relaxed text-[var(--ink)]/80">{result}</p>
    </div>
  );
}
