import { XCircle, CheckCircle2 } from 'lucide-react';

export default function ComparisonTable() {
  const comparisonData = [
    {
      risk: "May hallucinate laws",
      solution: "Answers strictly from verified documents",
    },
    {
      risk: "Answers everything (Unsafe)",
      solution: "Strictly rejects out-of-scope queries",
    },
    {
      risk: "No source traceability",
      solution: "Every claim backed by legal citations",
    },
    {
      risk: "Uncontrolled generic model",
      solution: "Domain-restricted & safety-controlled",
    },
  ];

  return (
    <div className="w-full space-y-4">
      {/* Header Labels */}
      <div className="grid grid-cols-2 gap-4 mb-6 px-4">
        <div className="text-xs font-semibold uppercase tracking-widest text-slate-400">General tools</div>
        <div className="text-xs font-semibold uppercase tracking-widest text-teal-400">This service</div>
      </div>

      {/* Rows */}
      <div className="space-y-3">
        {comparisonData.map((item, i) => (
          <div
            key={i}
            className="grid grid-cols-2 gap-4 group"
          >
            {/* Generic LLM Column */}
            <div className="flex items-start gap-3 rounded-xl border border-slate-800 bg-[#0b111e] p-4 transition-colors group-hover:border-slate-700">
              <XCircle className="text-rose-400 shrink-0 mt-0.5" size={18} />
              <span className="text-sm leading-tight text-slate-400">
                {item.risk}
              </span>
            </div>

            {/* Legal RAG Column */}
            <div className="flex items-start gap-3 rounded-xl border border-teal-500/20 bg-teal-950/25 p-4 transition-colors group-hover:border-teal-500/40 group-hover:bg-teal-950/35">
              <CheckCircle2 className="shrink-0 mt-0.5 text-teal-400" size={18} />
              <span className="text-sm font-medium leading-tight text-slate-200">
                {item.solution}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Visual Indicator of System Integrity */}
      <div className="mt-8 rounded-lg border border-slate-800 bg-[#0b111e] p-3 text-center">
        <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400">
          Source policy: <span className="text-teal-400 font-semibold">Cited references</span>
        </p>
      </div>
    </div>
  );
}
