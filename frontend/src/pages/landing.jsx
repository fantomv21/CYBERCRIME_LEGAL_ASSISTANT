import { Link } from "react-router-dom";
import { ArrowRight, FileText, Gavel, MapPin, Scale, ShieldCheck } from "lucide-react";
import Background from "../components/Background";
import StatsCard from "../components/StatsCard";
import BoundaryDemo from "../components/BoundaryDemo";
import ComparisonTable from "../components/ComparisonTable";
import RagFlow from "../components/RagFlow";
import SourcePreview from "../components/SourcePreview";
import ExampleQueries from "../components/ExampleQueries";
import ScrollReveal from "../components/ScrollReveal";

export default function Landing() {
  return (
    <Background>
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#090d16]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-3 text-slate-100">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-teal-500/30 bg-teal-500/10 text-teal-400 shadow-sm">
              <Gavel size={19} />
            </span>
            <span className="font-semibold tracking-tight text-slate-100">Cybercrime Legal Assistant</span>
          </Link>
          <Link
            to="/chat"
            className="hidden items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/80 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-teal-500/40 hover:bg-slate-800 sm:flex"
          >
            Open consultation <ArrowRight size={16} className="text-teal-400" />
          </Link>
        </div>
      </header>

      <section className="relative isolate overflow-hidden border-b border-slate-800/80 bg-[linear-gradient(135deg,#09121e_0%,#0c2028_52%,#0d1726_100%)] px-6 py-16 text-center text-slate-100 shadow-[0_24px_70px_-44px_rgba(0,0,0,0.9)] md:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-24 -top-36 h-[30rem] w-[30rem] rounded-full bg-teal-500/10 blur-3xl" />
          <div className="absolute -right-32 top-12 h-[26rem] w-[26rem] rounded-full border border-slate-700/30" />
          <div className="absolute -right-12 top-32 h-72 w-72 rounded-full bg-amber-500/[0.06] blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl">
          <ScrollReveal delay={50}>
            <div className="mx-auto mb-8 flex w-fit items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-2 text-xs font-semibold tracking-wide text-teal-300">
              <ShieldCheck size={15} />
              INDIAN CYBERCRIME LAW · CASE-BASED REFERENCES
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="mx-auto max-w-4xl">
              <h1 className="text-4xl font-semibold leading-tight tracking-tight text-slate-50 sm:text-5xl md:text-6xl">
                Clear guidance for
                <br className="hidden sm:block" /> <span className="text-teal-400">cybercrime matters.</span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
                Understand practical next steps and relevant Indian case records.
                Review the cited sources and speak with a qualified legal professional
                before acting on your situation.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  to="/chat"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-600 px-7 py-3.5 font-semibold text-slate-950 shadow-lg shadow-teal-950/50 transition-colors hover:bg-teal-500"
                >
                  Start a consultation <ArrowRight size={17} />
                </Link>
                <Link
                  to="/rti"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-7 py-3.5 font-semibold text-slate-100 transition-colors hover:border-slate-600 hover:bg-slate-800/80"
                >
                  <FileText size={17} className="text-teal-400" /> RTI application
                </Link>
              </div>

              <div className="mt-10 border-t border-slate-800 pt-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Find local support
                </p>
                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                  <Link
                    to="/cyber-cell"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-teal-500/40 hover:bg-slate-800/80"
                  >
                    <MapPin size={16} className="text-teal-400" />
                    Cyber crime police stations
                  </Link>
                  <Link
                    to="/legal-help"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-teal-500/40 hover:bg-slate-800/80"
                  >
                    <Scale size={16} className="text-teal-400" />
                    Legal help directory
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <StatsCard title="Case records" value="900+" />
          <StatsCard title="Indexed references" value="10K+" />
          <StatsCard title="Available" value="24 / 7" />
          <StatsCard title="Coverage" value="India" />
        </div>
      </section>

      <Divider />

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <ScrollReveal>
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-teal-400">A considered approach</p>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-100 md:text-4xl">
              Clear scope. Responsible guidance.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              The assistant focuses on Indian cybercrime matters, explains its
              limitations, and points you back to source material.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#111928] p-3 shadow-lg shadow-black/30 md:p-5">
            <BoundaryDemo />
          </div>
        </ScrollReveal>
      </section>

      <section className="border-y border-slate-800/80 bg-[#0d1422]/80 px-6 py-20 md:py-24">
        <ScrollReveal>
          <div className="mx-auto max-w-6xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-teal-400">How it works</p>
            <h2 className="mb-12 text-3xl font-semibold tracking-tight text-slate-100 md:text-4xl">
              From question to cited information
            </h2>
            <RagFlow />
          </div>
        </ScrollReveal>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-24">
        <ScrollReveal delay={100}>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-teal-400">Why references matter</p>
            <h2 className="mb-5 text-3xl font-semibold leading-tight tracking-tight text-slate-100 md:text-4xl">
              Legal information should be easy to check.
            </h2>
            <p className="mb-7 text-base leading-7 text-slate-400">
              General-purpose chat tools may provide incomplete or unsupported
              answers. This service is designed to keep cybercrime guidance tied
              to relevant case records and clearly identified sources.
            </p>
            <ul className="space-y-3 text-sm font-medium text-slate-300">
              {["Case references included with responses", "Focused on Indian cybercrime matters", "Practical steps and reporting resources"].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-teal-500/30 bg-teal-500/10 text-xs text-teal-400">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="rounded-2xl border border-slate-800 bg-[#111928] p-6 shadow-lg shadow-black/30 md:p-8">
            <ComparisonTable />
          </div>
        </ScrollReveal>
      </section>

      <section className="border-y border-slate-800/80 bg-[#0d1422]/80 px-6 py-20 text-center md:py-24">
        <ScrollReveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-teal-400">Transparency</p>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-100">
            Review the source material.
          </h2>
          <p className="mx-auto mb-10 mt-3 max-w-xl text-slate-400">
            Check the case references behind an answer and assess how they relate to your circumstances.
          </p>
          <SourcePreview />
        </ScrollReveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 text-center md:py-24">
        <ScrollReveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-teal-400">Explore an example</p>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-100">
            Start with a common question.
          </h2>
          <p className="mb-8 mt-3 text-slate-400">Choose a prompt to see how the consultation works.</p>
          <ExampleQueries />
        </ScrollReveal>
      </section>

      <footer className="border-t border-slate-800/80 bg-[#070b13] px-6 py-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-8 border-b border-slate-800 pb-8 md:flex-row md:items-center">
            <div>
              <p className="font-semibold text-slate-100">Cybercrime Legal Assistant</p>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
                An informational tool for cybercrime matters in India. It does not replace legal advice from a qualified professional.
              </p>
            </div>
            <Link
              to="/chat"
              className="inline-flex w-fit items-center gap-2 rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-teal-500"
            >
              Open consultation <ArrowRight size={16} />
            </Link>
          </div>
          <div className="flex flex-col justify-between gap-3 pt-6 text-xs text-slate-500 sm:flex-row">
            <span>© 2026 Cybercrime Legal Assistant</span>
            <span>For general information only · Not legal advice</span>
          </div>
        </div>
      </footer>
    </Background>
  );
}

function Divider() {
  return <div className="mx-auto h-px max-w-6xl bg-slate-800/80" />;
}
