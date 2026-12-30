/** A regression line with one point far from the data: the page you asked for. */
const points = [
  [30, 150],
  [55, 138],
  [70, 142],
  [95, 118],
  [112, 122],
  [135, 104],
  [160, 98],
  [178, 80],
  [200, 84],
  [222, 62],
  [245, 56],
  [268, 40],
  [86, 132],
  [150, 92],
  [210, 70],
];

export function LostPlot({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 320 180" role="img" aria-label={label} className="mx-auto w-full max-w-lg">
      <path d="M20 162L285 36" stroke="var(--accent)" strokeWidth="2" strokeDasharray="6 6" fill="none" />
      {points.map(([x, y], i) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="var(--foreground)" opacity="0.55">
          <animate
            attributeName="r"
            values="4;5.5;4"
            dur="2.4s"
            begin={`${i * 0.15}s`}
            repeatCount="indefinite"
          />
        </circle>
      ))}
      <g>
        <animateTransform
          attributeName="transform"
          type="translate"
          values="0 0; 8 -6; -4 4; 0 0"
          dur="5s"
          repeatCount="indefinite"
        />
        <circle cx="270" cy="140" r="16" fill="var(--accent)" opacity="0.18" />
        <circle cx="270" cy="140" r="7" fill="var(--accent)" />
        <text x="270" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
          OUTLIER
        </text>
      </g>
    </svg>
  );
}
