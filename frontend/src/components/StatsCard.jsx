export default function StatsCard({ title, value }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#111928]/90 p-6 text-center shadow-md shadow-black/20 transition-colors hover:border-teal-500/30">
      <p className="text-2xl font-semibold tracking-tight text-slate-100 md:text-3xl">{value}</p>
      <p className="mt-2 text-sm text-slate-400">{title}</p>
    </div>
  );
}
