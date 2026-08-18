const importanceColor = {
  high: "border-pen text-pen-light",
  medium: "border-stamp text-stamp",
  low: "border-paper/30 text-paper/50",
};

export default function SkillGapList({ skillGaps }) {
  if (!skillGaps?.length) return null;

  return (
    <div className="grid sm:grid-cols-2 gap-3">
      {skillGaps.map((gap, i) => (
        <div
          key={i}
          className={`flex items-start gap-3 border rounded-md p-3 bg-ink-light/40 ${
            gap.present ? "border-sage/40" : "border-pen/40"
          }`}
        >
          <span
            className={`mt-0.5 font-mono text-[10px] px-1.5 py-0.5 rounded-sm border ${
              importanceColor[gap.importance] || importanceColor.low
            }`}
          >
            {(gap.importance || "low").toUpperCase()}
          </span>
          <div>
            <p className="font-medium text-sm">
              {gap.skill}{" "}
              <span
                className={
                  gap.present ? "text-sage-light" : "text-pen-light"
                }
              >
                {gap.present ? "✓ present" : "✗ missing"}
              </span>
            </p>
            {gap.note && (
              <p className="text-xs text-paper/50 mt-1">{gap.note}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
