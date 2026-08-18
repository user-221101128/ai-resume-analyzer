export default function ScoreStamp({ score }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const verdict =
    score >= 85
      ? "STRONG MATCH"
      : score >= 65
      ? "NEEDS POLISH"
      : "MAJOR GAPS";

  const color = score >= 85 ? "#5F8B7C" : score >= 65 ? "#E0A63E" : "#C6432F";

  return (
    <div className="flex flex-col items-center gap-3 animate-stamp -rotate-3">
      <div className="relative w-36 h-36">
        <svg viewBox="0 0 130 130" className="w-full h-full -rotate-90">
          <circle
            cx="65"
            cy="65"
            r={radius}
            fill="none"
            stroke="#EDE7D6"
            strokeOpacity="0.15"
            strokeWidth="6"
          />
          <circle
            cx="65"
            cy="65"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono text-4xl font-medium text-paper">
            {score}
          </span>
          <span className="font-mono text-[10px] text-paper/50">/ 100</span>
        </div>
      </div>
      <div
        className="font-mono text-xs tracking-[0.2em] px-3 py-1 border-2 rounded-sm"
        style={{ borderColor: color, color }}
      >
        {verdict}
      </div>
    </div>
  );
}
