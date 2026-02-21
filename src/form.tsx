import { useRef, useState, type FormEvent } from "react";
import { Result, type ReadabilityLevel, type SentenceResult } from "./result";

function splitIntoSentences(text: string): string[] {
  const parts = text
    .split(/\r?\n/)
    .flatMap((line) => line.split(/(?<=[။.!?])\s*/))
    .map((sentence) => sentence.trim())
    .filter(Boolean);
  return parts.length > 0 ? parts : [text.trim()];
}

function simulatedScore(sentence: string, index: number): number {
  const chars = sentence.length;
  const words = sentence.split(/\s+/).filter(Boolean).length;
  const complexity = chars * 0.55 + words * 1.8;
  const seededNoise = (sentence.charCodeAt(0) + index * 7) % 11;
  const score = Math.round(100 - complexity + seededNoise);
  return Math.max(5, Math.min(98, score));
}

function levelFromScore(score: number): ReadabilityLevel {
  if (score >= 75) return "Primary";
  if (score >= 50) return "Lower Secondary";
  return "Higher Secondary";
}

function simulateBackendResponse(input: string): SentenceResult[] {
  const sentences = splitIntoSentences(input);
  return sentences.map((sentence, index) => {
    const score = simulatedScore(sentence, index);
    return {
      id: index + 1,
      sentence,
      score,
      level: levelFromScore(score),
    };
  });
}

export function QueryForm() {
  const models = ["SVM", "RandomForest", "LogisticRegression"];
  const [text, setText] = useState("");
  const [model, setModel] = useState(models[0]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<SentenceResult[]>([]);
  const [error, setError] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const input = text.trim();

    if (!input) {
      setError("Please paste some Myanmar text before analyzing.");
      setResults([]);
      return;
    }

    setError(null);
    setIsAnalyzing(true);
    setResults([]);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => {
      setResults(simulateBackendResponse(input));
      setIsAnalyzing(false);
    }, 1000);
  }

  return (
    <>
      <form
        className="mt-6 flex flex-col gap-3 rounded-xl border border-[#d8cfbf] bg-[#fffdf8] px-[1.2rem] pb-[1.35rem] pt-5 shadow-[0_10px_25px_rgba(71,56,31,0.08)]"
        onSubmit={handleSubmit}
      >
        <label className="text-base font-semibold text-[#1a3145]" htmlFor="myanmar-text">
          Paste Myanmar Text (မြန်မာစာ ထည့်ပါ)
        </label>
        <textarea
          className="w-full max-w-full resize-y rounded-[10px] border border-[#c6bba7] bg-[#fffcf4] px-[0.875rem] py-3 leading-6 text-[#1d2733] outline-none transition-shadow focus:border-[#0c6b58] focus:ring-4 focus:ring-[rgba(12,107,88,0.2)]"
          id="myanmar-text"
          name="myanmar-text"
          placeholder="ဒီစာကို ဖတ်ရခက်မခက် စစ်ဆေးပါ"
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <label className="text-base font-semibold text-[#1a3145]" htmlFor="model-select">
          Select Model
        </label>
        <div className="relative">
          <select
            className="w-full appearance-none rounded-[10px] border border-[#c6bba7] bg-[#fffcf4] px-[0.875rem] py-[0.7rem] pr-10 leading-[1.4] text-[#1d2733] outline-none transition-shadow focus:border-[#0c6b58] focus:ring-4 focus:ring-[rgba(12,107,88,0.2)]"
            name="model-select"
            id="model-select"
            value={model}
            onChange={(e) => setModel(e.target.value)}
          >
            {models.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[#0c6b58]">
            v
          </span>
        </div>

        {error && <p className="m-0 text-sm text-[#b42318]">{error}</p>}

        <button
          className="w-fit rounded-[10px] bg-[#0c6b58] px-4 py-[0.65rem] font-semibold text-white transition-colors hover:bg-[#084f42] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[rgba(12,107,88,0.2)] disabled:cursor-not-allowed disabled:opacity-70"
          type="submit"
          disabled={isAnalyzing}
        >
          {isAnalyzing ? "Analyzing..." : "Analyze"}
        </button>
      </form>

      <Result isAnalyzing={isAnalyzing} model={model} results={results} />
    </>
  );
}
