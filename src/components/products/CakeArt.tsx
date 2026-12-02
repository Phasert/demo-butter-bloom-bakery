/** Original illustrated cakes (drawn in code) for products awaiting photography. */
export function CakeArt({ art, title }: { art: "lemon-sage-cake" | "chocolate-celebration-cake"; title: string }) {
  if (art === "lemon-sage-cake") {
    return (
      <svg viewBox="0 0 400 500" className="h-full w-full" role="img" aria-label={title}>
        <rect width="400" height="500" fill="#EEF1E8" />
        <circle cx="320" cy="90" r="120" fill="#F9EBC4" opacity=".7" />
        <ellipse cx="200" cy="430" rx="160" ry="26" fill="#5D6D52" opacity=".15" />
        <ellipse cx="200" cy="412" rx="170" ry="22" fill="#FFFFFF" stroke="#DDE3D5" strokeWidth="3" />
        <path d="M70 200 V392 C70 410 330 410 330 392 V200 Z" fill="#C9D4BE" />
        <path d="M70 262 C120 272 280 272 330 262 V274 C280 284 120 284 70 274 Z" fill="#F1D58A" />
        <path d="M70 330 C120 340 280 340 330 330 V342 C280 352 120 352 70 342 Z" fill="#F1D58A" />
        <path d="M70 200 V392" stroke="#B9C7AD" strokeWidth="6" />
        <ellipse cx="200" cy="200" rx="130" ry="26" fill="#D7E0CD" />
        {[110, 150, 200, 250, 290].map((x, i) => (
          <path key={x} d={`M${x} ${196 - (i % 2) * 6} c-6-14 6-26 0-38`} stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" fill="none" opacity=".75" />
        ))}
        {[
          [150, 186],
          [220, 180],
          [262, 196],
        ].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${i * 25 - 20})`}>
            <circle r="20" fill="#F1D58A" stroke="#E2C06D" strokeWidth="3" />
            {Array.from({ length: 6 }, (_, k) => (
              <path key={k} d="M0 0 L0 -16" stroke="#FFF7DA" strokeWidth="2" transform={`rotate(${k * 60})`} />
            ))}
          </g>
        ))}
        <path d="M196 166 c-10-26 6-44 26-48" stroke="#5D6D52" strokeWidth="4" fill="none" strokeLinecap="round" />
        <ellipse cx="212" cy="140" rx="12" ry="6" fill="#A9B89D" transform="rotate(-30 212 140)" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" role="img" aria-label={title}>
      <rect width="400" height="500" fill="#F6DDE1" />
      <circle cx="80" cy="80" r="140" fill="#FBEDEF" />
      <ellipse cx="200" cy="440" rx="160" ry="24" fill="#493126" opacity=".16" />
      <ellipse cx="200" cy="422" rx="170" ry="22" fill="#FFF8EF" stroke="#EBD9C7" strokeWidth="3" />
      <path d="M80 170 V400 C80 420 320 420 320 400 V170 Z" fill="#5A3526" />
      {[226, 284, 342].map((y) => (
        <path key={y} d={`M80 ${y} C140 ${y + 8} 260 ${y + 8} 320 ${y} V${y + 10} C260 ${y + 18} 140 ${y + 18} 80 ${y + 10} Z`} fill="#8A5A45" />
      ))}
      <path
        d="M80 170 V214 C86 230 96 230 100 214 V200 C106 236 120 236 124 206 V196 C132 250 150 250 154 204 V196 C162 226 176 226 180 200 V196 C188 246 206 246 210 204 V196 C218 230 232 230 236 202 V196 C244 240 262 240 266 206 V196 C272 226 286 226 290 200 V196 C298 236 314 236 320 210 V170 Z"
        fill="#2F1F18"
      />
      <ellipse cx="200" cy="172" rx="120" ry="24" fill="#2F1F18" />
      <ellipse cx="170" cy="166" rx="40" ry="6" fill="#6B4334" opacity=".6" />
      {[
        [150, 154],
        [200, 146],
        [248, 156],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${i * 18 - 14})`}>
          <path d="M0 -26 C-14 -24 -22 -8 -18 4 C-14 14 -4 16 0 16 C4 16 14 14 18 4 C22 -8 14 -24 0 -26Z" fill="#C42A3F" />
          <path d="M-10 -24 0 -18l10-6-4-4-6 3-6-3Z" fill="#6E8B57" />
        </g>
      ))}
    </svg>
  );
}
