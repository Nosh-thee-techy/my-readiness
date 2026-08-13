const BAND_COLORS = {
  credit_ready: "#1F7A4D",
  almost_there: "#C4A35A",
  building_trust: "#C45C26",
};

export default function ScoreGauge({ score, bandKey }) {
  const size = 220;
  const stroke = 14;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, Number(score) || 0));
  const offset = circumference - (clamped / 100) * circumference;
  const color = BAND_COLORS[bandKey] || BAND_COLORS.almost_there;

  return (
    <div className="relative mx-auto h-[220px] w-[220px]">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#E8F5EE"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 900ms ease" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center rotate-0">
        <span className="font-display text-6xl font-semibold leading-none text-forest">{clamped}</span>
        <span className="mt-1 text-sm font-medium text-forest/60">/ 100</span>
      </div>
    </div>
  );
}
