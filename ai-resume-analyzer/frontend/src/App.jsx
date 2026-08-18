import { useState } from "react";
import UploadPanel from "./components/UploadPanel.jsx";
import AnalysisReport from "./components/AnalysisReport.jsx";

export default function App() {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async ({ file, jobDescription }) => {
    setLoading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("jobDescription", jobDescription);

      const res = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Analysis failed.");

      setAnalysis(data.analysis);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ink bg-grid-lines bg-[size:32px_32px]">
      <div className="min-h-screen bg-gradient-to-b from-ink via-ink to-ink-deep">
        <header className="max-w-3xl mx-auto px-6 pt-16 pb-10 text-center">
          <p className="font-mono text-xs tracking-[0.3em] text-stamp mb-4">
            RESUME · ATS · MARKUP
          </p>
          <h1 className="font-display text-4xl sm:text-5xl leading-tight">
            Get your resume past the{" "}
            <span className="text-pen-light">bots</span> and in front of the{" "}
            <span className="text-stamp">humans</span>.
          </h1>
          <p className="text-paper/60 mt-4 max-w-xl mx-auto">
            Upload a resume and, optionally, a target job posting. You'll get
            an ATS score, keyword scan, skill-gap breakdown, and margin
            notes with concrete rewrites — the way a sharp recruiter would
            mark it up.
          </p>
        </header>

        <main className="px-6 pb-24">
          {analysis ? (
            <AnalysisReport
              analysis={analysis}
              onReset={() => setAnalysis(null)}
            />
          ) : (
            <UploadPanel
              onSubmit={handleSubmit}
              loading={loading}
              error={error}
            />
          )}
        </main>

        <footer className="text-center text-paper/30 text-xs font-mono pb-10">
          Runs on the OpenAI API · your files aren't stored
        </footer>
      </div>
    </div>
  );
}
