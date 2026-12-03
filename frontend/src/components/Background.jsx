export default function Background({ children }) {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[linear-gradient(160deg,#070a12_0%,#0b1120_48%,#080d18_100%)] text-slate-100">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-48 top-32 h-[30rem] w-[30rem] rounded-full bg-teal-500/[0.06] blur-3xl" />
        <div className="absolute -right-40 top-[46rem] h-[32rem] w-[32rem] rounded-full bg-indigo-500/[0.06] blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-500/20 to-transparent" />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
