import { useState } from "react";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import { ArrowLeft, Download, Eye, FileText } from "lucide-react";
import Background from "../components/Background";

export default function RTIForm() {
  const navigate = useNavigate();

  const [showPreview, setShowPreview] = useState(false);
  const [pdfPreviewUrl, setPdfPreviewUrl] = useState(null);

  const [form, setForm] = useState({
    name: "",
    address: "",
    pio: "",
    info: "",
    date: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const inputClass = `
    w-full p-3.5 rounded-xl border
    bg-[#0b101b]
    text-slate-100
    placeholder-slate-500
    border-slate-800
    focus:outline-none focus:border-teal-500/50 focus:ring-2 focus:ring-teal-500/20
    transition-colors
  `;

  /* ================= PDF GENERATION ================= */

  const generateRTIPDF = () => {
    if (!form.name || !form.address || !form.pio || !form.info || !form.date) {
      alert("Please fill all fields before generating the RTI application.");
      return null;
    }

    const doc = new jsPDF("p", "mm", "a4");

    const marginX = 20;
    let y = 25;
    const pageHeight = doc.internal.pageSize.height;
    const contentWidth = 170;

    const addText = (
      text,
      style = "normal",
      size = 12,
      spacing = 7
    ) => {
      doc.setFont("times", style);
      doc.setFontSize(size);
      const lines = doc.splitTextToSize(text, contentWidth);
      lines.forEach((line) => {
        if (y > pageHeight - 25) {
          doc.addPage();
          y = 25;
        }
        doc.text(line, marginX, y);
        y += spacing;
      });
    };

    /* -------- Header -------- */
    doc.setFont("times", "bold");
    doc.setFontSize(14);
    doc.text("FORM ‘A’", 105, y, { align: "center" });
    y += 6;

    doc.setFont("times", "normal");
    doc.setFontSize(10);
    doc.text("(See Rule 3 of the Right to Information Rules, 2012)", 105, y, {
      align: "center",
    });
    y += 14;

    /* -------- Address -------- */
    addText("To,", "bold");
    addText("The Public Information Officer (PIO),");
    addText(form.pio);
    y += 6;

    /* -------- Subject -------- */
    addText(
      "Subject: Application seeking information under Section 6(1) of the Right to Information Act, 2005.",
      "bold"
    );
    y += 6;

    /* -------- Body -------- */
    addText("Sir / Madam,");
    addText(
      "I, the undersigned, hereby seek the following information under the provisions of the Right to Information Act, 2005. The requisite particulars are furnished below:"
    );
    y += 4;

    /* -------- Applicant Details -------- */
    addText(`1. Name of the Applicant: ${form.name}`);
    addText(`2. Address for Correspondence: ${form.address}`);
    y += 4;

    /* -------- Information Sought -------- */
    addText("3. Particulars of Information Required:");
    addText(form.info);
    y += 4;

    /* -------- Declarations -------- */
    addText("4. Declaration:");
    addText(
      "(i) The information sought does not fall under the exemptions specified under Sections 8 and 9 of the RTI Act, 2005."
    );
    addText(
      "(ii) To the best of my knowledge, the information sought pertains to your public authority."
    );
    addText("(iii) I am a citizen of India.");
    y += 10;

    /* -------- Closing -------- */
    addText(
      "I request you to kindly provide the above information within the statutory time limit prescribed under the Act."
    );
    y += 10;

    addText("Yours faithfully,");
    y += 14;

    addText("(Signature of the Applicant)", "italic", 11);
    addText(form.name, "bold");
    y += 6;

    addText("Place: ____________________");
    addText(`Date: ${form.date}`);

    return doc;
  };

  /* ================= DOWNLOAD ================= */

  const downloadRTIPDF = () => {
    const doc = generateRTIPDF();
    if (!doc) return;

    const safeName = form.name.replace(/[^a-zA-Z0-9]/g, "_");
    doc.save(`RTI_Application_FormA_${safeName}.pdf`);
  };

  /* ================= PREVIEW ================= */

  const openPdfPreview = () => {
    const doc = generateRTIPDF();
    if (!doc) return;

    const blob = doc.output("blob");
    const url = URL.createObjectURL(blob);
    setPdfPreviewUrl(url);
    setShowPreview(true);
  };

  const closePreview = () => {
    if (pdfPreviewUrl) URL.revokeObjectURL(pdfPreviewUrl);
    setPdfPreviewUrl(null);
    setShowPreview(false);
  };

  return (
    <Background>
      <div className="min-h-screen text-slate-100 p-6 sm:p-10">
        <div className="max-w-3xl mx-auto space-y-6">

          {/* Back */}
          <button
            onClick={() => navigate("/chat")}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl
              bg-[#111928] text-slate-300 border border-slate-800
              hover:border-teal-500/40 hover:text-slate-100 transition"
          >
            <ArrowLeft size={16} />
            <span>Back to Chat</span>
          </button>

          <div className="rounded-2xl border border-slate-800 bg-[#111928] p-6 sm:p-8 shadow-xl shadow-black/30 space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-teal-500/30 bg-teal-500/10 text-teal-400">
                <FileText size={22} />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-100">
                  RTI Application Generator
                </h1>
                <p className="text-sm text-slate-400">
                  Draft a Form &lsquo;A&rsquo; application under the Right to Information Act, 2005
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="space-y-4">
              <input className={inputClass} name="name" placeholder="Applicant Name" onChange={handleChange} />
              <textarea className={inputClass} name="address" placeholder="Address for Correspondence" rows={2} onChange={handleChange} />
              <input className={inputClass} name="pio" placeholder="PIO Office / Department" onChange={handleChange} />
              <textarea className={inputClass} name="info" placeholder="Particulars of Information Requested" rows={5} onChange={handleChange} />
              <input type="date" className={`${inputClass} [color-scheme:dark]`} name="date" onChange={handleChange} />
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={openPdfPreview}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800 border border-slate-700
                  text-slate-100 font-semibold hover:bg-slate-700 transition"
              >
                <Eye size={18} className="text-teal-400" />
                <span>View Preview</span>
              </button>

              <button
                onClick={downloadRTIPDF}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-600
                  text-slate-950 font-semibold hover:bg-teal-500 transition shadow-lg shadow-teal-950/50"
              >
                <Download size={18} />
                <span>Download PDF</span>
              </button>
            </div>
          </div>
        </div>

        {/* PDF Preview Modal */}
        {showPreview && pdfPreviewUrl && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm">
            <div className="bg-[#111928] w-full max-w-5xl h-[85vh] mx-4 rounded-2xl shadow-2xl border border-slate-800 flex flex-col overflow-hidden">

              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#0b101b]">
                <h2 className="font-semibold text-slate-100">RTI Application – PDF Preview</h2>
                <button onClick={closePreview} className="text-2xl text-slate-400 hover:text-rose-400 transition-colors">
                  ×
                </button>
              </div>

              <iframe
                src={pdfPreviewUrl}
                title="RTI PDF Preview"
                className="flex-1 w-full bg-slate-950"
              />

              <div className="flex justify-end gap-3 px-6 py-4 border-t border-slate-800 bg-[#0b101b]">
                <button
                  onClick={closePreview}
                  className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 hover:bg-slate-700 transition"
                >
                  Close
                </button>

                <button
                  onClick={downloadRTIPDF}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-slate-950 font-semibold transition"
                >
                  <Download size={16} />
                  <span>Download PDF</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Background>
  );
}
