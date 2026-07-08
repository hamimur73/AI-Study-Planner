import ReactMarkdown from "react-markdown";
import jsPDF from "jspdf";

function ResultCard({ studyPlan }) {
  if (!studyPlan) return null;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(studyPlan);
      alert("✅ Study Plan copied!");
    } catch {
      alert("❌ Failed to copy.");
    }
  };
  const downloadPDF = () => {
  const doc = new jsPDF();

  doc.setFont("helvetica");

  doc.setFontSize(18);
  doc.text("AI Study Planner", 20, 20);

  doc.setFontSize(11);

  const lines = doc.splitTextToSize(studyPlan, 170);

  doc.text(lines, 20, 35);

  doc.save("AI_Study_Plan.pdf");
};

  return (
    <section className="result-card">

      <div className="result-header">
        <h2>📄 Your AI Study Plan</h2>

        <div className="button-group">

  <button
    className="copy-btn"
    onClick={copyToClipboard}
  >
    📋 Copy
  </button>

  <button
    className="pdf-btn"
    onClick={downloadPDF}
  >
    📄 Download PDF
  </button>

</div>
      </div>

      <div className="markdown-output">
        <ReactMarkdown>
          {studyPlan}
        </ReactMarkdown>
      </div>

    </section>
  );
}

export default ResultCard;