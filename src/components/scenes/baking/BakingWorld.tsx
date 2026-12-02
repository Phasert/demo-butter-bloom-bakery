import { forwardRef } from "react";
import { BEADS, CAMERA, DUST, LINER_XS, SPRINKLES, STAND } from "./world";

/** Liner + batter + dome drawn around a base-centre origin. Shared by the tray cupcakes and the hero cupcake on the stand. */
function MiniCupcake({ index }: { index?: number }) {
  return (
    <g data-liner={index}>
      <path d="M-47 -80 C-47 -128 47 -128 47 -80 Z" data-el="dome" fill="#F2D894" />
      <g data-el="crumbs" opacity="0">
        {[
          [-22, -96],
          [8, -108],
          [26, -92],
          [-6, -90],
          [-30, -86],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={2.2} fill="#B97A3F" opacity=".55" />
        ))}
      </g>
      <path d="M-33 0 L-45 -80 L45 -80 L33 0 Z" fill="#F2BCC6" />
      <rect data-el="fill" x="-45" y="0" width="90" height="0" fill="#F2D894" clipPath="url(#bs-liner)" />
      {[-3, -2, -1, 0, 1, 2, 3].map((k) => (
        <path key={k} d={`M${k * 9.5} 0 L${k * 13} -80`} stroke="#D98998" strokeOpacity=".55" strokeWidth="2" />
      ))}
      <path d="M-45 -80 H45" stroke="#E7A4B1" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

export const BakingWorld = forwardRef<SVGSVGElement, { className?: string }>(function BakingWorld({ className }, ref) {
  return (
    <svg ref={ref} viewBox={CAMERA.wide} preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="bs-liner">
          <path d="M-33 0 L-45 -80 L45 -80 L33 0 Z" />
        </clipPath>
        <clipPath id="bs-bowl-inside">
          <ellipse cx="700" cy="545" rx="194" ry="39" />
        </clipPath>
        <clipPath id="bs-front" clipPathUnits="userSpaceOnUse">
          <path
            clipRule="evenodd"
            d="M-1000 -1000 H6000 V2000 H-1000 Z M496 545 A204 42 0 0 0 904 545 C899 672 800 704 700 704 C600 704 501 672 496 545 Z"
          />
        </clipPath>
        <linearGradient id="bs-wall" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#FFF6EA" />
          <stop offset="1" stopColor="#F6E6D2" />
        </linearGradient>
        <linearGradient id="bs-counter" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#E9D2B4" />
          <stop offset=".08" stopColor="#DDBF98" />
          <stop offset="1" stopColor="#C9A57C" />
        </linearGradient>
        <linearGradient id="bs-bowl" x1="0" x2="1">
          <stop offset="0" stopColor="#E9EFE4" />
          <stop offset=".45" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#C9D3C0" />
        </linearGradient>
        <radialGradient id="bs-glow" cx=".5" cy=".55" r=".6">
          <stop offset="0" stopColor="#FFD08A" />
          <stop offset=".6" stopColor="#FF9F43" />
          <stop offset="1" stopColor="#C8642A" />
        </radialGradient>
        <radialGradient id="bs-frost" cx=".38" cy=".32" r=".7">
          <stop offset="0" stopColor="#FFF1F3" />
          <stop offset=".45" stopColor="#F2B6C1" />
          <stop offset="1" stopColor="#D98998" />
        </radialGradient>
        <radialGradient id="bs-studio" cx=".62" cy=".45" r=".75">
          <stop offset="0" stopColor="#FFF4F2" />
          <stop offset=".55" stopColor="#F6DDE1" />
          <stop offset="1" stopColor="#E7C3C1" />
        </radialGradient>
        <linearGradient id="bs-beam" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity=".85" />
          <stop offset="1" stopColor="#FFF3D9" stopOpacity="0" />
        </linearGradient>
        <filter id="bs-dof" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur data-el="dofBlur" stdDeviation="0" />
        </filter>
      </defs>

      {/* ───── background (blurred for depth of field in the finale) ───── */}
      <g filter="url(#bs-dof)">
        <rect x="-1000" y="-1000" width="7000" height="1700" fill="url(#bs-wall)" />
        {/* tiles behind oven & stand */}
        <g opacity=".35" stroke="#E5D2BC" strokeWidth="2">
          {Array.from({ length: 30 }, (_, i) => (
            <path key={i} d={`M${2200 + i * 80} -400 V700`} />
          ))}
          {Array.from({ length: 14 }, (_, i) => (
            <path key={i} d={`M2200 ${-400 + i * 80} H4600`} />
          ))}
        </g>
        {/* window */}
        <g>
          <rect x="110" y="40" width="440" height="390" rx="14" fill="#FDFBF6" stroke="#E7D6BF" strokeWidth="12" />
          <path d="M330 40 V430 M110 235 H550" stroke="#E7D6BF" strokeWidth="10" />
          <path d="M140 400 C200 330 260 360 300 300 C330 260 360 270 380 240" stroke="#C9D4BE" strokeWidth="6" fill="none" opacity=".6" />
        </g>
        <polygon data-el="beams" points="120,60 560,60 1180,700 380,700" fill="url(#bs-beam)" opacity=".35" />
        {/* shelf */}
        <g>
          <rect x="880" y="250" width="460" height="14" rx="4" fill="#C9A57C" />
          <rect x="910" y="182" width="56" height="68" rx="10" fill="#F1D58A" opacity=".75" />
          <rect x="990" y="170" width="44" height="80" rx="8" fill="#A9B89D" opacity=".7" />
          <path d="M1070 250 v-56 h70 v56 Z" fill="#FBF3E6" stroke="#E5D2BC" strokeWidth="3" />
          <path d="M1170 250 c0-50 20-80 40-80 s40 30 40 80Z" fill="#F6DDE1" />
          <path d="M1210 170 c-8-20 -2-40 10-50 M1210 170 c10-18 26-24 38-22" stroke="#A9B89D" strokeWidth="5" fill="none" strokeLinecap="round" />
        </g>
        <rect x="-1000" y="700" width="7000" height="1000" fill="url(#bs-counter)" />
        <path d="M-1000 700 H6000" stroke="#F3E2CA" strokeWidth="4" />

        {/* oven body */}
        <g>
          <rect x="2330" y="170" width="940" height="530" rx="26" fill="#EFE5D8" stroke="#DCCDBB" strokeWidth="4" />
          <rect x="2330" y="170" width="940" height="96" rx="26" fill="#E3D6C5" />
          {[2420, 2510, 3090, 3180].map((x, i) => (
            <g key={x} data-el={i === 0 ? "knob" : undefined}>
              <circle cx={x} cy="218" r="24" fill="#CDBBA5" />
              <rect x={x - 3} y="196" width="6" height="22" rx="3" fill="#6B5044" />
            </g>
          ))}
          <rect x="2720" y="196" width="160" height="44" rx="10" fill="#3A2A22" />
          <circle data-el="ovenLight" cx="2800" cy="218" r="9" fill="#5A4A40" />
          <rect x="2410" y="290" width="780" height="360" rx="12" fill="#3A2A22" />
          <rect data-el="glow" x="2410" y="290" width="780" height="360" rx="12" fill="url(#bs-glow)" opacity="0" />
          <path d="M2420 520 H3180 M2420 642 H3180" stroke="#7B6253" strokeWidth="5" />
        </g>

        {/* tray (slides into the oven) */}
        <g data-el="tray">
          <rect x="1460" y="700" width="680" height="14" rx="7" fill="#C7CBCF" />
          <rect x="1460" y="696" width="680" height="6" rx="3" fill="#E3E6E9" />
          {LINER_XS.map((x, i) => (
            <g key={x} transform={`translate(${x} 700)`}>
              <MiniCupcake index={i} />
            </g>
          ))}
        </g>

        {/* oven door, hinged at the bottom */}
        <g data-el="door">
          {/* frame with a real opening (even-odd), so the interior shows through tinted glass */}
          <path
            fillRule="evenodd"
            d="M2408 280 H3192 A18 18 0 0 1 3210 298 V642 A18 18 0 0 1 3192 660 H2408 A18 18 0 0 1 2390 642 V298 A18 18 0 0 1 2408 280 Z M2464 336 H3136 A14 14 0 0 1 3150 350 V590 A14 14 0 0 1 3136 604 H2464 A14 14 0 0 1 2450 590 V350 A14 14 0 0 1 2464 336 Z"
            fill="#EADFD1"
            stroke="#D5C4AF"
            strokeWidth="4"
          />
          <rect x="2450" y="336" width="700" height="268" rx="14" fill="#5A3B2A" opacity=".16" />
          <rect data-el="doorGlow" x="2450" y="336" width="700" height="268" rx="14" fill="#FFB565" opacity="0" style={{ mixBlendMode: "screen" }} />
          <path d="M2470 352 L2560 352 L2470 440Z" fill="#fff" opacity=".18" />
          <rect x="2470" y="298" width="660" height="16" rx="8" fill="#B8A48C" />
        </g>
        <g data-el="steam" opacity="0" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" fill="none">
          <path d="M2600 300 c-30-40 30-60 0-110" />
          <path d="M2800 290 c-30-40 30-60 0-120" />
          <path d="M3000 300 c-30-40 30-60 0-110" />
        </g>
      </g>

      {/* studio sweep for the finale */}
      <rect data-el="backdrop" x="2900" y="-1000" width="2400" height="2800" fill="url(#bs-studio)" opacity="0" />

      {/* decorating stand */}
      <g>
        <ellipse cx={STAND.x} cy="700" rx="140" ry="16" fill="#493126" opacity=".12" />
        <path d={`M${STAND.x - 46} 700 L${STAND.x - 26} 662 H${STAND.x + 26} L${STAND.x + 46} 700 Z`} fill="#EDE3D6" />
        <ellipse cx={STAND.x} cy="652" rx="232" ry="30" fill="#F8F1E7" stroke="#E2D4C2" strokeWidth="4" />
        <ellipse cx={STAND.x} cy="648" rx="150" ry="16" fill="#493126" opacity=".08" />
      </g>

      {/* ───── kitchen ingredients (resting on the counter) ───── */}
      {/* bowl */}
      <g data-el="bowlMove">
        <g data-el="bowlTilt">
          <ellipse cx="700" cy="702" rx="78" ry="11" fill="#493126" opacity=".16" />
          <path d="M496 545 C501 672 600 704 700 704 C800 704 899 672 904 545 Z" fill="url(#bs-bowl)" />
          <ellipse cx="700" cy="545" rx="204" ry="42" fill="#DCE4D4" />
          <ellipse cx="700" cy="549" rx="194" ry="37" fill="#C3CEB8" />
          <g clipPath="url(#bs-bowl-inside)">
            <path data-el="flourMound" d="M560 590 Q 640 520 730 590 Z" fill="#FBF7F0" />
            <path data-el="sugarMound" d="M650 594 Q 745 530 840 594 Z" fill="#FFFFFF" />
            <g data-el="sugarSparkle" opacity=".7" fill="#E9E1D3">
              <circle cx="720" cy="568" r="2" />
              <circle cx="760" cy="562" r="2" />
              <circle cx="790" cy="574" r="2" />
            </g>
            <g data-el="yolkIn" opacity="0">
              <ellipse cx="700" cy="556" rx="34" ry="10" fill="#FFF8E8" opacity=".8" />
              <ellipse cx="700" cy="553" rx="15" ry="8" fill="#F4B63A" />
            </g>
            <rect data-el="butterIn" x="630" y="548" width="54" height="22" rx="5" fill="#F1D58A" opacity="0" />
            <ellipse data-el="milkPool" cx="700" cy="570" rx="190" ry="30" fill="#FFFDF6" opacity="0" />
            <circle data-el="vanillaSpot" cx="690" cy="560" r="7" fill="#5A3526" opacity="0" />
            <g data-el="batter" opacity="0">
              <ellipse data-el="batterFill" cx="700" cy="556" rx="196" ry="38" fill="#EDE0C6" />
              <g transform="translate(700 556) scale(1 .19)">
                <g data-el="swirl" opacity=".9">
                  <path d="M0 0 C60 -20 120 40 90 110 C50 190 -120 170 -150 60 C-180 -60 -40 -170 80 -150" stroke="#FFF4D6" strokeWidth="18" fill="none" strokeLinecap="round" />
                  <path d="M-20 20 C-90 30 -110 -60 -40 -100 C40 -140 160 -80 150 20" stroke="#E2B04A" strokeWidth="10" fill="none" strokeLinecap="round" opacity=".7" />
                </g>
              </g>
            </g>
            <ellipse data-el="ripple" cx="700" cy="560" rx="60" ry="12" fill="none" stroke="#FFFFFF" strokeWidth="4" opacity="0" />
          </g>
          {/* front lip */}
          <path d="M496 545 A204 42 0 0 0 904 545" fill="none" stroke="#F4F7F1" strokeWidth="6" />
        </g>
      </g>

      {/* batter stream for filling liners */}
      <rect data-el="batterStream" x="0" y="458" width="16" height="0" rx="8" fill="#F2D58A" />

      {/* everything that enters the bowl is clipped by the bowl front so it reads as "inside" */}
      <g clipPath="url(#bs-front)">
        <rect data-el="flourStream" x="680" y="420" width="22" height="0" rx="8" fill="#FBF7F0" />
        <rect data-el="sugarStream" x="724" y="432" width="16" height="0" rx="7" fill="#FFFFFF" stroke="#EDE5D8" strokeDasharray="2 6" />
        <rect data-el="milkStream" x="776" y="472" width="13" height="0" rx="6" fill="#FFFDF6" />
        <g data-el="drops" fill="#5A3526">
          <circle cx="658" cy="474" r="5" />
          <circle cx="658" cy="474" r="4.5" />
          <circle cx="658" cy="474" r="4" />
        </g>
        <g data-el="yolkFall">
          <ellipse cx="0" cy="6" rx="18" ry="12" fill="#FFF8E8" opacity=".75" />
          <circle cx="0" cy="0" r="13" fill="#F4B63A" />
          <circle cx="-4" cy="-4" r="4" fill="#FFE2A0" />
        </g>
        <g data-el="butter">
          <rect x="-40" y="-20" width="80" height="40" rx="6" fill="#F1D58A" />
          <rect x="-40" y="-20" width="80" height="12" rx="6" fill="#F7E3A8" />
          <path d="M-30 -2 H20" stroke="#fff" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" />
        </g>
        <g data-el="whisk">
          <g data-el="loops">
            {[30, 22, 14, 6].map((rx) => (
              <ellipse key={rx} cx="0" cy="-62" rx={rx} ry="62" fill="none" stroke="#7F858B" strokeWidth="5" />
            ))}
          </g>
          <rect x="-11" y="-132" width="22" height="18" rx="4" fill="#A8ABAE" />
          <rect x="-9" y="-290" width="18" height="162" rx="9" fill="#C58F55" />
          <circle cx="0" cy="-276" r="4" fill="#8C5F35" />
        </g>
      </g>

      {/* flour dust & puff */}
      <g data-el="dust" fill="#FFFFFF">
        {DUST.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={d.r} opacity={d.o} />
        ))}
      </g>
      <g data-el="puff" fill="#FFFFFF">
        {[
          [650, 520, 26],
          [700, 505, 34],
          [745, 522, 24],
          [610, 530, 16],
          [790, 534, 16],
        ].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} opacity="0" />
        ))}
      </g>

      {/* resting containers (drawn above the bowl so they read in front while pouring) */}
      <g data-el="sack">
        <path d="M-60 0 L-56 -140 Q-52 -168 -30 -160 L30 -160 Q52 -168 56 -140 L60 0 Z" fill="#F3EADB" stroke="#E0D0B8" strokeWidth="3" />
        <path d="M-34 -160 Q0 -150 34 -160 L28 -176 Q0 -168 -28 -176 Z" fill="#E8DCC7" />
        <rect x="-38" y="-104" width="76" height="40" rx="6" fill="#A9B89D" opacity=".85" />
        <text x="0" y="-78" textAnchor="middle" fontFamily="Georgia, serif" fontSize="18" fill="#FFF8EF" fontStyle="italic">
          flour
        </text>
      </g>
      <g data-el="jar">
        <rect x="-38" y="-100" width="76" height="100" rx="12" fill="#EAF0EC" opacity=".9" stroke="#D3DDD6" strokeWidth="3" />
        <rect x="-32" y="-74" width="64" height="70" rx="8" fill="#FFFFFF" />
        <g fill="#EDE5D8">
          <circle cx="-14" cy="-50" r="2" />
          <circle cx="10" cy="-30" r="2" />
          <circle cx="18" cy="-60" r="2" />
        </g>
        <rect data-el="lid" x="-34" y="-114" width="68" height="16" rx="5" fill="#C9B79C" />
      </g>
      <g data-el="vanilla">
        <rect x="-15" y="-66" width="30" height="66" rx="7" fill="#5A3526" />
        <rect x="-7" y="-90" width="14" height="26" rx="3" fill="#6B4334" />
        <rect x="-15" y="-46" width="30" height="20" fill="#F1D58A" />
      </g>
      <g data-el="eggDish">
        <ellipse cx="1020" cy="694" rx="72" ry="12" fill="#F8F1E7" stroke="#E5D6C2" strokeWidth="3" />
        <ellipse cx="1046" cy="664" rx="22" ry="28" fill="#F6EBDD" stroke="#E6D6C0" strokeWidth="2" />
      </g>
      <g data-el="egg">
        <path data-el="eggBottom" d="M-22 0 L-13 -4 L-6 3 L1 -4 L8 3 L14 -4 L22 0 A22 28 0 0 1 -22 0 Z" fill="#F6EBDD" stroke="#E6D6C0" strokeWidth="2" />
        <path data-el="eggTop" d="M-22 0 A22 28 0 0 1 22 0 L14 -4 L8 3 L1 -4 L-6 3 L-13 -4 Z" fill="#F6EBDD" stroke="#E6D6C0" strokeWidth="2" />
        <path data-el="crack" d="M-22 0 L-13 -4 L-6 3 L1 -4 L8 3 L14 -4 L22 0" fill="none" stroke="#B59C7E" strokeWidth="2" strokeDasharray="60" strokeDashoffset="60" />
      </g>
      <g>
        <ellipse cx="1160" cy="694" rx="62" ry="10" fill="#F8F1E7" stroke="#E5D6C2" strokeWidth="3" />
      </g>
      <g data-el="jug">
        <path d="M-46 0 L-50 -96 Q-48 -112 -40 -112 L40 -112 Q48 -112 46 -96 L50 0 Z" fill="#FFFFFF" stroke="#E3E8EA" strokeWidth="3" />
        <path d="M-40 -112 L-60 -118 L-46 -96 Z" fill="#FFFFFF" stroke="#E3E8EA" strokeWidth="2" />
        <path d="M46 -86 C80 -84 80 -26 46 -24" fill="none" stroke="#E3E8EA" strokeWidth="9" />
        <rect x="-44" y="-66" width="88" height="62" rx="4" fill="#FFFDF6" />
      </g>

      {/* ───── decorating close-up ───── */}
      <g data-el="standGroup">
        <g data-el="hero">
          <MiniCupcake />
        </g>
        <g data-el="beads">
          {BEADS.map((b, i) => (
            <g key={i} visibility="hidden">
              <circle cx={b.x} cy={b.y} r={b.r} fill="url(#bs-frost)" />
              <path
                d={`M${b.x - b.r * 0.55} ${b.y - b.r * 0.15} q${b.r * 0.55} ${-b.r * 0.5} ${b.r * 1.1} 0`}
                stroke="#FFF7F8"
                strokeOpacity=".7"
                strokeWidth={Math.max(1.5, b.r * 0.12)}
                fill="none"
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>
        <g data-el="sprinkles">
          {SPRINKLES.map((s, i) =>
            s.pearl ? (
              <circle key={i} cx="0" cy="0" r="4.2" fill={s.color} stroke="#C9B99A" strokeWidth=".8" visibility="hidden" />
            ) : (
              <rect key={i} x="-7" y="-2.3" width="14" height="4.6" rx="2.3" fill={s.color} stroke="#493126" strokeOpacity=".08" visibility="hidden" />
            ),
          )}
        </g>
        <g data-el="berry">
          <path d="M0 -92 C-22 -88 -42 -52 -40 -28 C-38 -6 -20 2 0 2 C20 2 38 -6 40 -28 C42 -52 22 -88 0 -92 Z" fill="#C42A3F" />
          <path d="M-14 -80 C-24 -66 -30 -48 -28 -34" stroke="#E8687A" strokeWidth="6" fill="none" strokeLinecap="round" opacity=".7" />
          {[
            [-18, -40],
            [-4, -56],
            [12, -44],
            [22, -24],
            [-24, -20],
            [0, -26],
            [8, -72],
            [-10, -10],
            [14, -8],
          ].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="2" ry="3" fill="#F6DFA0" />
          ))}
          <path d="M-34 -4 C-24 -16 -10 -8 0 -2 C10 -8 24 -16 34 -4 C22 6 8 2 0 6 C-8 2 -22 6 -34 -4 Z" fill="#6E8B57" />
          <path d="M0 4 V18" stroke="#5D7A49" strokeWidth="4" strokeLinecap="round" />
        </g>
        <ellipse data-el="spec" cx={STAND.x - 60} cy="300" rx="28" ry="70" fill="#FFFFFF" opacity="0" />
      </g>

      {/* piping bag: positioned every frame at the current bead */}
      <g data-el="bagWrap" opacity="0">
        <g data-el="bag">
          <path d="M-60 -250 L66 -250 L13 -34 L-13 -34 Z" fill="#FFFFFF" opacity=".75" stroke="#EDE3E6" strokeWidth="3" />
          <path d="M-42 -200 L44 -200 L12 -40 L-12 -40 Z" fill="#F2B6C1" opacity=".85" />
          <path d="M-12 -36 L12 -36 L5 0 L-5 0 Z" fill="#C9C2B8" />
          <path d="M-5 0 L-3 -30 M5 0 L3 -30" stroke="#9C958C" strokeWidth="1.5" />
        </g>
      </g>
    </svg>
  );
});
