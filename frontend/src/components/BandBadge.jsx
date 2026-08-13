const STYLES = {
  credit_ready: "bg-forest-mint text-forest-leaf",
  almost_there: "bg-gold-soft text-[#8A6D2A]",
  building_trust: "bg-clay-soft text-clay",
};

export default function BandBadge({ bandKey, label }) {
  const tone = STYLES[bandKey] || STYLES.almost_there;
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${tone}`}>
      {label}
    </span>
  );
}
