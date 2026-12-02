import { resolveConfig, type CupcakeConfig } from "@/lib/custom";

/** Pure-SVG cupcake drawn from a configuration. Used for cart thumbnails and the no-WebGL preview. */
export function CupcakeIllustration({
  config,
  className = "h-full w-full",
  title,
}: {
  config: CupcakeConfig;
  className?: string;
  title?: string;
}) {
  const r = resolveConfig(config);
  const frost = r.frostingColor;
  const has = (id: string) => config.toppings.includes(id);
  const sprinkles = r.sprinkles.palette;
  const dots = [
    [70, 92, 20],
    [92, 74, -30],
    [118, 86, 60],
    [134, 104, 10],
    [84, 112, -60],
    [108, 58, 40],
    [60, 112, 75],
    [126, 66, -15],
    [100, 98, 85],
    [146, 118, -40],
    [78, 64, 30],
    [112, 118, 5],
  ];
  return (
    <svg viewBox="0 0 200 220" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <defs>
        <linearGradient id="ci-frost" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".18" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="206" rx="62" ry="8" fill="#493126" opacity=".12" />
      {/* liner */}
      <path d="M44 132h112l-14 70a8 8 0 0 1-8 6H66a8 8 0 0 1-8-6Z" fill="#F6DDE1" />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${52 + i * 12} 134 L${60 + i * 10} 206`} stroke="#D98998" strokeOpacity=".55" strokeWidth="2" />
      ))}
      {/* cake dome */}
      <path d="M40 136c0-22 26-32 60-32s60 10 60 32Z" fill={r.cake.color} />
      {/* frosting swirl */}
      <g>
        <path d="M34 128c0-20 30-28 66-28s66 8 66 28c0 10-30 14-66 14s-66-4-66-14Z" fill={frost} />
        <path d="M46 104c0-18 24-26 54-26s54 8 54 26c0 9-24 13-54 13s-54-4-54-13Z" fill={frost} />
        <path d="M60 80c0-15 18-21 40-21s40 6 40 21c0 8-18 11-40 11s-40-3-40-11Z" fill={frost} />
        <path d="M76 58c0-12 10-18 24-18s24 6 24 18c0 6-10 9-24 9s-24-3-24-9Z" fill={frost} />
        <path d="M92 40c0-8 4-14 10-18 2 6 6 10 6 16 0 4-4 6-8 6s-8-1-8-4Z" fill={frost} />
        <path d="M34 22h132v122H34Z" fill="url(#ci-frost)" style={{ mixBlendMode: "soft-light" }} opacity=".9" />
      </g>
      {sprinkles.length > 0 &&
        dots.map(([x, y, rot], i) =>
          config.sprinkles === "pearl" ? (
            <circle key={i} cx={x} cy={y} r="3.2" fill={sprinkles[i % sprinkles.length]} stroke="#493126" strokeOpacity=".12" />
          ) : (
            <rect
              key={i}
              x={x - 5}
              y={y - 1.6}
              width="10"
              height="3.2"
              rx="1.6"
              fill={sprinkles[i % sprinkles.length]}
              transform={`rotate(${rot} ${x} ${y})`}
            />
          ),
        )}
      {has("pearl-crown") &&
        Array.from({ length: 7 }, (_, i) => {
          const a = (i / 7) * Math.PI * 2;
          return <circle key={i} cx={100 + Math.cos(a) * 22} cy={56 + Math.sin(a) * 6} r="4.2" fill="#FFFDF8" stroke="#C9B99A" strokeWidth=".8" />;
        })}
      {has("chocolate-shard") && <path d="M112 50 136 18l6 4-20 34Z" fill="#3D271E" />}
      {has("sage-flower") && (
        <g transform="translate(70 66)">
          {Array.from({ length: 5 }, (_, i) => (
            <ellipse key={i} cx="0" cy="-7" rx="4.5" ry="8" fill="#C9D4BE" transform={`rotate(${i * 72})`} />
          ))}
          <circle r="3.5" fill="#F1D58A" />
        </g>
      )}
      {has("strawberry") && (
        <g transform="translate(100 26)">
          <path d="M0 -6c-14 0-18 10-14 20 3 8 10 14 14 14s11-6 14-14c4-10 0-20-14-20Z" fill="#C8394A" />
          <path d="M-9 -6 0 -1l9-5-4-3-5 3-5-3Z" fill="#6F8B5B" />
          {[
            [-6, 4],
            [5, 6],
            [0, 14],
            [-4, 20],
            [6, 18],
          ].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="1" ry="1.6" fill="#F1D58A" />
          ))}
        </g>
      )}
    </svg>
  );
}
