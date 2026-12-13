// The hanko-style seal. Vermilion appears nowhere else on the site.
export default function Seal({ size = 30, className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center bg-seal font-display font-semibold leading-none select-none ${className}`}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.62,
        color: "var(--sheet)",
        borderRadius: Math.max(2, size * 0.08),
        boxShadow: `inset 0 0 0 ${Math.max(1.5, size * 0.06)}px var(--seal), inset 0 0 0 ${Math.max(2.5, size * 0.1)}px var(--sheet)`,
      }}
    >
      版
    </span>
  );
}
