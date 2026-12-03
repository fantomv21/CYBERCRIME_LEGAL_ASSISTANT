import { useState } from "react";
import { BadgeCheck, FileText, MessageSquare, Search } from "lucide-react";

const steps = [
  {
    title: "Describe the issue",
    description: "Ask a question about a cybercrime matter.",
    detail: "Share only the information needed to explain the situation.",
    icon: MessageSquare
  },
  {
    title: "Find related records",
    description: "Search the case collection for relevant material.",
    detail: "The service retrieves records that may relate to the question.",
    icon: Search
  },
  {
    title: "Prepare an explanation",
    description: "Summarize information from the retrieved records.",
    detail: "The response is informational and may not cover every legal issue.",
    icon: FileText
  },
  {
    title: "Review references",
    description: "Check the cited material and decide on next steps.",
    detail: "Consult a qualified legal professional for advice on your case.",
    icon: BadgeCheck
  }
];

export default function RagFlow() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="grid gap-4 text-left md:grid-cols-2 xl:grid-cols-4">
      {steps.map((step, index) => {
        const Icon = step.icon;
        const isActive = activeStep === index;

        return (
          <button
            key={step.title}
            type="button"
            aria-pressed={isActive}
            onClick={() => setActiveStep(index)}
            className={`rounded-xl border p-5 text-left transition-colors ${
              isActive
                ? "border-teal-500/50 bg-[#111928] shadow-lg shadow-black/30"
                : "border-slate-800 bg-[#0f1623]/80 hover:border-slate-700 hover:bg-[#111928]"
            }`}
          >
            <div className="mb-5 flex items-center justify-between">
              <span className="text-xs font-semibold tracking-widest text-slate-400">
                STEP 0{index + 1}
              </span>
              <span className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
                isActive
                  ? "border-teal-500/40 bg-teal-500/15 text-teal-400"
                  : "border-slate-800 bg-slate-900 text-slate-400"
              }`}>
                <Icon size={18} />
              </span>
            </div>
            <h3 className="mb-2 font-semibold text-slate-100">{step.title}</h3>
            <p className="min-h-12 text-sm leading-6 text-slate-400">{step.description}</p>
            {isActive && (
              <p className="mt-4 border-t border-slate-800 pt-3 text-xs leading-5 text-slate-300">
                {step.detail}
              </p>
            )}
          </button>
        );
      })}
    </div>
  );
}
