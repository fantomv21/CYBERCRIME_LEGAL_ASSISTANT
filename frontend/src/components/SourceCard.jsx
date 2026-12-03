import { BookOpen, Calendar } from "lucide-react";

export default function SourceCard({ source }) {
  return (
    <div className="group rounded-xl border border-slate-800 bg-[#0f1726] p-4 shadow-sm transition-colors hover:border-teal-500/40 hover:bg-[#131e31]">
      <div className="flex items-start gap-3">
        {/* Icon Accent */}
        <div className="mt-1 rounded-lg border border-slate-800 bg-slate-900 p-2 transition-colors group-hover:border-teal-500/30 group-hover:bg-teal-500/10">
          <BookOpen size={14} className="text-slate-400 group-hover:text-teal-400" />
        </div>

        <div className="flex-1">
          {/* Header & Year */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
            <h4 className="text-sm font-semibold leading-tight text-slate-100">
              {source.title}
            </h4>
            {source.year && (
              <div className="flex items-center gap-1 rounded border border-slate-800 bg-slate-900 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                <Calendar size={10} />
                {source.year}
              </div>
            )}
          </div>

          {/* Summary */}
          <p className="border-l border-slate-700 pl-3 text-xs leading-relaxed text-slate-400">
            {source.summary}
          </p>
        </div>
      </div>
    </div>
  );
}
