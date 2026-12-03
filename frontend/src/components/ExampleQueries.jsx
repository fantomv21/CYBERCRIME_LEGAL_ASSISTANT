export default function ExampleQueries() {
  const queries = [
    "Summarize a phishing case",
    "Why was IPC 420 applied?",
    "Explain judgment reasoning"
  ];

  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {queries.map((q, i) => (
        <span
          key={i}
          className="cursor-default rounded-full border border-slate-800 bg-[#111928] px-4 py-2 text-sm text-slate-300 shadow-sm"
        >
          {q}
        </span>
      ))}
    </div>
  );
}
