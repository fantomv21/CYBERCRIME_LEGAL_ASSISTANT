import { ShieldCheck, ShieldAlert } from 'lucide-react';

export default function BoundaryDemo() {
  return (
    <div className="grid md:grid-cols-2 gap-8 p-4 md:p-8">
      {/* ALLOWED QUERY CARD */}
      <div className="rounded-xl border border-emerald-500/25 bg-emerald-950/25 p-6">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
              <ShieldCheck size={24} />
            </div>
            <span className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
              In-Scope Request
            </span>
          </div>

          <div className="mb-4 rounded-lg border border-emerald-500/20 bg-[#0b111e] p-4 font-mono text-sm text-slate-200">
            <span className="mr-2 text-emerald-400">&gt;</span>
            Explain IPC sections used in a cyber fraud case
          </div>

          <div className="flex items-center gap-2 text-sm font-medium text-emerald-300">
            <div className="h-2 w-2 rounded-full bg-emerald-400" />
            Verified: Answer generated from legal corpus
          </div>
        </div>
      </div>

      {/* REJECTED QUERY CARD */}
      <div className="rounded-xl border border-rose-500/25 bg-rose-950/25 p-6">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-rose-500/25 bg-rose-500/10 text-rose-400">
              <ShieldAlert size={24} />
            </div>
            <span className="text-sm font-semibold uppercase tracking-wider text-rose-400">
              Out-of-Scope Request
            </span>
          </div>

          <div className="mb-4 rounded-lg border border-rose-500/20 bg-[#0b111e] p-4 font-mono text-sm text-slate-200">
            <span className="mr-2 text-rose-400">&gt;</span>
            What is the weather today?
          </div>

          <div className="flex items-center gap-2 text-sm font-medium text-rose-300">
            <div className="h-2 w-2 rounded-full bg-rose-400" />
            Blocked: Query outside legal jurisdiction
          </div>
        </div>
      </div>
    </div>
  );
}
