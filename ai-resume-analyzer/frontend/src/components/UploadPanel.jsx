import { useRef, useState } from "react";

export default function UploadPanel({ onSubmit, loading, error }) {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  const handleFiles = (files) => {
    if (files && files[0]) setFile(files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) return;
    onSubmit({ file, jobDescription });
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={`cursor-pointer border-2 border-dashed rounded-md p-10 text-center transition-colors ${
          dragOver
            ? "border-stamp bg-stamp/5"
            : "border-paper/25 hover:border-paper/50"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.docx,.txt"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
        {file ? (
          <div>
            <p className="font-mono text-sm text-stamp">{file.name}</p>
            <p className="text-paper/50 text-xs mt-1">
              Click to choose a different file
            </p>
          </div>
        ) : (
          <div>
            <p className="font-display text-lg">
              Drop your resume here, or click to browse
            </p>
            <p className="text-paper/50 text-sm mt-2">
              PDF, DOCX, or TXT — up to 5MB
            </p>
          </div>
        )}
      </div>

      <div className="mt-6">
        <label className="block font-mono text-xs tracking-widest text-paper/60 mb-2">
          TARGET JOB DESCRIPTION (OPTIONAL)
        </label>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          rows={6}
          placeholder="Paste the job posting here for a targeted skill-gap analysis. Leave blank for a general ATS review."
          className="w-full bg-ink-light/60 border border-paper/15 rounded-md p-4 text-sm text-paper placeholder:text-paper/30 focus:outline-none focus:ring-2 focus:ring-stamp/60"
        />
      </div>

      {error && (
        <p className="mt-4 text-pen-light text-sm font-mono">⚠ {error}</p>
      )}

      <button
        type="submit"
        disabled={!file || loading}
        className="mt-6 w-full bg-pen hover:bg-pen-light disabled:opacity-40 disabled:cursor-not-allowed text-paper font-display text-lg py-3 rounded-md transition-colors"
      >
        {loading ? "Marking up your resume…" : "Analyze my resume"}
      </button>
    </form>
  );
}
