import ScoreStamp from "./ScoreStamp.jsx";
import SkillGapList from "./SkillGapList.jsx";

function KeywordPills({ words, variant }) {
  if (!words?.length) return null;
  const styles =
    variant === "match"
      ? "border-sage/50 text-sage-light bg-sage/10"
      : "border-pen/50 text-pen-light bg-pen/10";
  return (
    <div className="flex flex-wrap gap-2">
      {words.map((w, i) => (
        <span
          key={i}
          className={`font-mono text-xs px-2 py-1 rounded-sm border ${styles}`}
        >
          {w}
        </span>
      ))}
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="mt-8">
      <h3 className="font-mono text-xs tracking-[0.2em] text-paper/50 mb-3">
        {title}
      </h3>
      {children}
    </div>
  );
}

export default function AnalysisReport({ analysis, onReset }) {
  const {
    atsScore,
    summary,
    strengths,
    formattingIssues,
    missingKeywords,
    matchedKeywords,
    skillGaps,
    improvementSuggestions,
  } = analysis;

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="flex flex-col sm:flex-row items-center gap-8 bg-paper text-ink rounded-lg paper-shadow p-8">
        <ScoreStamp score={atsScore} />
        <p className="font-display text-lg leading-snug">{summary}</p>
      </div>

      <div className="bg-ink-light/30 border border-paper/10 rounded-lg p-8 mt-6">
        {strengths?.length > 0 && (
          <Section title="STRENGTHS">
            <ul className="space-y-2">
              {strengths.map((s, i) => (
                <li key={i} className="flex gap-2 text-sm">
                  <span className="text-sage-light">＋</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {(matchedKeywords?.length > 0 || missingKeywords?.length > 0) && (
          <Section title="KEYWORD SCAN">
            <div className="space-y-3">
              <div>
                <p className="text-xs text-sage-light mb-2">Matched</p>
                <KeywordPills words={matchedKeywords} variant="match" />
              </div>
              <div>
                <p className="text-xs text-pen-light mb-2">Missing</p>
                <KeywordPills words={missingKeywords} variant="missing" />
              </div>
            </div>
          </Section>
        )}

        {skillGaps?.length > 0 && (
          <Section title="SKILL-GAP ANALYSIS">
            <SkillGapList skillGaps={skillGaps} />
          </Section>
        )}

        {improvementSuggestions?.length > 0 && (
          <Section title="MARGIN NOTES — SUGGESTED EDITS">
            <div className="space-y-4 border-l-2 border-pen/40 pl-4">
              {improvementSuggestions.map((sug, i) => (
                <div key={i}>
                  <p className="font-mono text-[11px] text-pen-light tracking-wide">
                    {sug.section?.toUpperCase()}
                  </p>
                  <p className="text-sm text-paper/70 pen-underline inline">
                    {sug.issue}
                  </p>
                  <p className="text-sm mt-1">{sug.suggestion}</p>
                </div>
              ))}
            </div>
          </Section>
        )}

        {formattingIssues?.length > 0 && (
          <Section title="FORMATTING RISKS">
            <ul className="space-y-2">
              {formattingIssues.map((f, i) => (
                <li key={i} className="flex gap-2 text-sm">
                  <span className="text-stamp">⚑</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </Section>
        )}
      </div>

      <button
        onClick={onReset}
        className="mt-6 w-full border border-paper/20 hover:border-paper/40 text-paper/70 font-mono text-xs tracking-widest py-3 rounded-md transition-colors"
      >
        ANALYZE ANOTHER RESUME
      </button>
    </div>
  );
}
