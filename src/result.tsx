export type ReadabilityLevel = "Primary" | "Lower Secondary" | "Higher Secondary";

export type SentenceResult = {
  text: string;
  level: ReadabilityLevel;
};

type ResultProps = {
  isAnalyzing: boolean;
  model: string;
  results: SentenceResult[];
};

function levelStyles(level: ReadabilityLevel): { badge: string; bar: string } {
  if (level === "Primary") {
    return { badge: "bg-[#dcfce7] text-[#166534]", bar: "bg-[#16a34a]" };
  }
  if (level === "Lower Secondary") {
    return { badge: "bg-[#fef3c7] text-[#92400e]", bar: "bg-[#d97706]" };
  }
  return { badge: "bg-[#fee2e2] text-[#991b1b]", bar: "bg-[#dc2626]" };
}

export function Result({ isAnalyzing, model, results }: ResultProps) {
  if (!isAnalyzing && results.length === 0) {
    return null;
  }

  return (
    <section className="mt-6 rounded-xl border border-[#d8cfbf] bg-[#fffdf8] p-5 shadow-[0_10px_25px_rgba(71,56,31,0.08)]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="m-0 text-lg font-bold text-[#17324a]">Analysis Results</h2>
        <span className="rounded-full bg-[#e8efe6] px-3 py-1 text-xs font-semibold text-[#0c6b58]">
          Model: {model}
        </span>
      </div>

      {isAnalyzing ? (
        <div className="space-y-3">
          <p className="text-sm text-[#596576]">Analyzing readability...</p>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[#efe8dc]">
            <div className="h-full w-1/3 animate-pulse rounded-full bg-[#0c6b58]" />
          </div>
        </div>
      ) : (
        <>
          <ul className="space-y-3">
            {results.map((item) => {
              const styles = levelStyles(item.level);
              return (
                <li key={`${item.text}-${item.level}`} className="rounded-lg border border-[#eadfce] bg-[#fffcf4] p-3">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-[#1d2733]">Sentence</span>
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${styles.badge}`}>
                      {item.level}
                    </span>
                  </div>
                  <p className="mb-0 text-sm leading-6 text-[#1d2733]">{item.text}</p>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
}
