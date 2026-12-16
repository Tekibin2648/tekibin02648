import React from 'react';

export const LogoEmblem: React.FC<{ gold?: string }> = ({ gold = '#F5B82E' }) => (
  <svg viewBox="0 0 48 48" className="w-10 h-10 shrink-0" fill="none" aria-hidden="true">
    <rect x="6" y="28" width="7" height="14" rx="1.5" fill={gold} opacity="0.8" />
    <rect x="16" y="22" width="7" height="20" rx="1.5" fill={gold} opacity="0.9" />
    <rect x="26" y="16" width="7" height="26" rx="1.5" fill={gold} />
    <path
      d="M5 24 L17 15 L24 19 L39 7"
      stroke="#FFE082"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M32 6.5 L40 6.5 L40 14.5"
      stroke="#FFE082"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const HeroBullionBackdrop: React.FC = () => (
  <svg
    viewBox="0 0 680 340"
    className="w-full h-full object-cover select-none pointer-events-none"
    fill="none"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="heroGoldGlow" cx="65%" cy="45%" r="55%">
        <stop offset="0%" stopColor="#F5B82E" stopOpacity="0.45" />
        <stop offset="55%" stopColor="#B87A0B" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#0E1218" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="goldBarFace" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFE58F" />
        <stop offset="45%" stopColor="#F5B82E" />
        <stop offset="100%" stopColor="#A66B05" />
      </linearGradient>
      <linearGradient id="goldBarSide" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#D49617" />
        <stop offset="100%" stopColor="#633D02" />
      </linearGradient>
      <linearGradient id="silverBarFace" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F9FAFB" />
        <stop offset="50%" stopColor="#D1D5DB" />
        <stop offset="100%" stopColor="#6B7280" />
      </linearGradient>
      <linearGradient id="silverBarSide" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#9CA3AF" />
        <stop offset="100%" stopColor="#374151" />
      </linearGradient>
      <linearGradient id="chartLineGlow" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stopColor="#D97706" stopOpacity="0.3" />
        <stop offset="100%" stopColor="#FDE047" stopOpacity="0.95" />
      </linearGradient>
    </defs>

    <rect width="680" height="340" fill="url(#heroGoldGlow)" />

    {/* Background chart bars & glowing market trendline */}
    <g opacity="0.35">
      {[80, 120, 160, 200, 240, 280, 320, 360, 400, 440, 480, 520, 560, 600, 640].map((x, idx) => {
        const h = 45 + ((idx * 29) % 125);
        return (
          <rect
            key={x}
            x={x}
            y={300 - h}
            width="14"
            height={h}
            rx="2"
            fill="#F5B82E"
            opacity={0.12 + idx * 0.025}
          />
        );
      })}
    </g>

    <path
      d="M20 265 L95 225 L145 242 L225 182 L285 205 L360 138 L420 156 L515 84 L575 102 L652 38"
      stroke="url(#chartLineGlow)"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M626 36 L655 34 L652 63" stroke="#FDE047" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />

    {/* Gold 999.9 Ingot */}
    <g transform="translate(275, 42) rotate(12)">
      <path d="M18 16 L128 0 L175 185 L52 215 Z" fill="url(#goldBarSide)" />
      <path d="M26 22 L118 8 L160 178 L58 205 Z" fill="url(#goldBarFace)" stroke="#FFF3C4" strokeWidth="2" />
      <text
        x="86"
        y="76"
        textAnchor="middle"
        fill="#6B4202"
        fontSize="24"
        fontWeight="800"
        fontFamily="Outfit, sans-serif"
      >
        GOLD
      </text>
      <text
        x="90"
        y="102"
        textAnchor="middle"
        fill="#7C4D03"
        fontSize="16"
        fontWeight="700"
        fontFamily="Outfit, sans-serif"
      >
        999.9
      </text>
    </g>

    {/* Coin stacks left & right */}
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <g key={`c1-${i}`} transform={`translate(240, ${266 - i * 11})`}>
        <ellipse cx="44" cy="14" rx="44" ry="12" fill="#9A6204" />
        <ellipse cx="44" cy="10" rx="44" ry="12" fill="url(#goldBarFace)" stroke="#FFE58F" strokeWidth="1" />
      </g>
    ))}
    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
      <g key={`c2-${i}`} transform={`translate(405, ${268 - i * 11})`}>
        <ellipse cx="48" cy="14" rx="48" ry="13" fill="#9A6204" />
        <ellipse cx="48" cy="10" rx="48" ry="13" fill="url(#goldBarFace)" stroke="#FFE58F" strokeWidth="1" />
      </g>
    ))}

    {/* Silver 999.0 Bar */}
    <g transform="translate(520, 118) rotate(-14)">
      <path d="M10 12 L112 0 L152 140 L44 162 Z" fill="url(#silverBarSide)" />
      <path d="M18 18 L104 8 L140 134 L50 153 Z" fill="url(#silverBarFace)" stroke="#FFFFFF" strokeWidth="1.5" />
      <text
        x="74"
        y="68"
        textAnchor="middle"
        fill="#374151"
        fontSize="20"
        fontWeight="800"
        fontFamily="Outfit, sans-serif"
      >
        SILVER
      </text>
      <text
        x="77"
        y="90"
        textAnchor="middle"
        fill="#4B5563"
        fontSize="14"
        fontWeight="700"
        fontFamily="Outfit, sans-serif"
      >
        999.0
      </text>
    </g>
  </svg>
);

export const GoldBarThumb: React.FC = () => (
  <svg viewBox="0 0 80 64" className="w-16 h-14 shrink-0" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="gThumb" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFF0A8" />
        <stop offset="50%" stopColor="#F5B82E" />
        <stop offset="100%" stopColor="#9E6506" />
      </linearGradient>
    </defs>
    <ellipse cx="40" cy="52" rx="30" ry="6" fill="#000" opacity="0.45" />
    <path d="M12 38 L38 14 L68 22 L44 50 Z" fill="url(#gThumb)" stroke="#FFE58F" strokeWidth="1.2" />
    <path d="M12 38 L44 50 L44 56 L12 44 Z" fill="#8C5804" />
    <path d="M44 50 L68 22 L68 29 L44 56 Z" fill="#B67809" />
  </svg>
);

export const SilverBarThumb: React.FC = () => (
  <svg viewBox="0 0 80 64" className="w-16 h-14 shrink-0" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="sThumb" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="55%" stopColor="#CBD5E1" />
        <stop offset="100%" stopColor="#64748B" />
      </linearGradient>
    </defs>
    <ellipse cx="40" cy="52" rx="30" ry="6" fill="#000" opacity="0.45" />
    <path d="M12 38 L38 14 L68 22 L44 50 Z" fill="url(#sThumb)" stroke="#F8FAFC" strokeWidth="1.2" />
    <path d="M12 38 L44 50 L44 56 L12 44 Z" fill="#475569" />
    <path d="M44 50 L68 22 L68 29 L44 56 Z" fill="#64748B" />
  </svg>
);

export const UsFlagBadge: React.FC = () => (
  <svg viewBox="0 0 64 64" className="w-14 h-14 shrink-0 rounded-full shadow-md" aria-hidden="true">
    <clipPath id="usCircle">
      <circle cx="32" cy="32" r="30" />
    </clipPath>
    <g clipPath="url(#usCircle)">
      <rect width="64" height="64" fill="#FFFFFF" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={i * 5} width="64" height="5" fill="#DC2626" />
      ))}
      <rect width="32" height="34" fill="#1E3A8A" />
      {[8, 16, 24].map((x) =>
        [7, 15, 23].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" fill="#FFFFFF" />)
      )}
    </g>
    <circle cx="32" cy="32" r="30" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="2" />
  </svg>
);

export const CurrencyCoinsCluster: React.FC = () => (
  <svg viewBox="0 0 80 70" className="w-16 h-14 shrink-0" aria-hidden="true">
    <g transform="translate(20, 16)">
      <circle r="14" fill="#10B981" stroke="#6EE7B7" strokeWidth="1.5" />
      <text x="0" y="5" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">$</text>
    </g>
    <g transform="translate(50, 20)">
      <circle r="13" fill="#475569" stroke="#CBD5E1" strokeWidth="1.5" />
      <text x="0" y="4" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">S</text>
    </g>
    <g transform="translate(22, 48)">
      <circle r="14" fill="#D97706" stroke="#FDE68A" strokeWidth="1.5" />
      <text x="0" y="5" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">€</text>
    </g>
    <g transform="translate(52, 48)">
      <circle r="14" fill="#2563EB" stroke="#93C5FD" strokeWidth="1.5" />
      <text x="0" y="5" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">£</text>
    </g>
  </svg>
);

export const CalculatorScalesArt: React.FC = () => (
  <svg viewBox="0 0 240 200" className="w-full h-full" fill="none" aria-hidden="true">
    <defs>
      <radialGradient id="calcGlow" cx="60%" cy="55%" r="55%">
        <stop offset="0%" stopColor="#F5B82E" stopOpacity="0.38" />
        <stop offset="100%" stopColor="#141923" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="brassScale" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FDE68A" />
        <stop offset="50%" stopColor="#D97706" />
        <stop offset="100%" stopColor="#78350F" />
      </linearGradient>
    </defs>
    <rect width="240" height="200" fill="url(#calcGlow)" />

    {/* Brass balance scale */}
    <g transform="translate(96, 14)">
      <rect x="64" y="12" width="6" height="122" rx="3" fill="url(#brassScale)" />
      <ellipse cx="67" cy="138" rx="34" ry="8" fill="url(#brassScale)" />
      <path d="M18 32 L116 26" stroke="url(#brassScale)" strokeWidth="5" strokeLinecap="round" />
      <path d="M18 32 L6 78 M18 32 L30 78" stroke="#FCD34D" strokeWidth="1.5" />
      <path d="M4 78 Q18 90 32 78 Z" fill="url(#brassScale)" />
      <path d="M116 26 L104 72 M116 26 L128 72" stroke="#FCD34D" strokeWidth="1.5" />
      <path d="M102 72 Q116 84 130 72 Z" fill="url(#brassScale)" />
    </g>

    {/* Calculator body */}
    <g transform="translate(22, 68) rotate(-6)">
      <rect width="92" height="118" rx="10" fill="#1F2937" stroke="#6B7280" strokeWidth="2" />
      <rect x="10" y="10" width="72" height="24" rx="4" fill="#9CA3AF" />
      <text x="76" y="27" textAnchor="end" fill="#111827" fontSize="13" fontWeight="700" fontFamily="monospace">
        349500
      </text>
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2, 3].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={10 + col * 19}
            y={42 + row * 17}
            width="14"
            height="12"
            rx="2.5"
            fill={col === 3 ? '#F5B82E' : '#374151'}
          />
        ))
      )}
    </g>

    {/* Stacked gold coins */}
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <g key={`sc-${i}`} transform={`translate(115, ${172 - i * 8})`}>
        <ellipse cx="22" cy="6" rx="22" ry="6" fill="#92400E" />
        <ellipse cx="22" cy="4" rx="22" ry="6" fill="#FBBF24" />
      </g>
    ))}
    {[0, 1, 2, 3].map((i) => (
      <g key={`sc2-${i}`} transform={`translate(158, ${176 - i * 8})`}>
        <ellipse cx="20" cy="6" rx="20" ry="5.5" fill="#92400E" />
        <ellipse cx="20" cy="4" rx="20" ry="5.5" fill="#FCD34D" />
      </g>
    ))}
  </svg>
);

export const CementBricksArt: React.FC = () => (
  <svg viewBox="0 0 130 165" className="w-full h-full" fill="none" aria-hidden="true">
    <rect width="130" height="165" rx="8" fill="#E5E7EB" />
    {/* Cement bag */}
    <g transform="translate(18, 22)">
      <path d="M10 12 Q47 4 84 12 L90 124 Q47 132 4 124 Z" fill="#D6C6A5" stroke="#B6A37E" strokeWidth="1.5" />
      <rect x="14" y="34" width="66" height="44" rx="4" fill="#EFE4CE" />
      <text x="47" y="54" textAnchor="middle" fill="#57534E" fontSize="13" fontWeight="800" fontFamily="Outfit, sans-serif">
        CEMENT
      </text>
      <text x="47" y="70" textAnchor="middle" fill="#78716C" fontSize="9" fontWeight="600">
        50 KG • GRADE 53
      </text>
    </g>
    {/* Red Bricks */}
    <g transform="translate(6, 128)">
      <rect x="0" y="10" width="44" height="18" rx="2" fill="#B91C1C" stroke="#7F1D1D" />
      <rect x="48" y="10" width="44" height="18" rx="2" fill="#DC2626" stroke="#7F1D1D" />
      <rect x="22" y="-5" width="44" height="18" rx="2" fill="#C2410C" stroke="#7C2D12" />
    </g>
  </svg>
);

export const NewsThumbArt: React.FC<{ type: 'gold' | 'silver' | 'dollar' }> = ({ type }) => {
  if (type === 'gold') {
    return (
      <svg viewBox="0 0 120 76" className="w-full h-full object-cover" aria-hidden="true">
        <rect width="120" height="76" fill="#291E07" />
        <path d="M18 52 L44 26 L76 32 L52 60 Z" fill="#F5B82E" stroke="#FDE68A" />
        <path d="M52 44 L78 18 L106 24 L82 52 Z" fill="#D97706" stroke="#FDE68A" />
        <circle cx="94" cy="56" r="10" fill="#FBBF24" stroke="#FEF08A" />
      </svg>
    );
  }
  if (type === 'silver') {
    return (
      <svg viewBox="0 0 120 76" className="w-full h-full object-cover" aria-hidden="true">
        <rect width="120" height="76" fill="#1E293B" />
        <path d="M14 54 L38 28 L72 34 L48 60 Z" fill="#CBD5E1" stroke="#F8FAFC" />
        <path d="M50 46 L76 20 L108 26 L84 54 Z" fill="#94A3B8" stroke="#F8FAFC" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 76" className="w-full h-full object-cover" aria-hidden="true">
      <rect width="120" height="76" fill="#143322" />
      <rect x="12" y="18" width="96" height="42" rx="4" fill="#6EE7B7" stroke="#047857" strokeWidth="2" />
      <circle cx="60" cy="39" r="13" fill="#065F46" opacity="0.25" />
      <text x="60" y="45" textAnchor="middle" fill="#064E3B" fontSize="18" fontWeight="800">
        $100
      </text>
    </svg>
  );
};

export const GuideThumbArt: React.FC<{ type: 'rings' | 'coins' | 'calculator' }> = ({ type }) => {
  if (type === 'rings') {
    return (
      <svg viewBox="0 0 220 130" className="w-full h-full object-cover" aria-hidden="true">
        <rect width="220" height="130" fill="#2A1B14" />
        <ellipse cx="86" cy="72" rx="34" ry="26" fill="none" stroke="#F5B82E" strokeWidth="12" />
        <ellipse cx="136" cy="64" rx="34" ry="26" fill="none" stroke="#FCD34D" strokeWidth="11" />
        <ellipse cx="86" cy="72" rx="34" ry="26" fill="none" stroke="#FEF08A" strokeWidth="2" />
      </svg>
    );
  }
  if (type === 'coins') {
    return (
      <svg viewBox="0 0 220 130" className="w-full h-full object-cover" aria-hidden="true">
        <rect width="220" height="130" fill="#1F242D" />
        <circle cx="75" cy="70" r="30" fill="#CBD5E1" stroke="#F8FAFC" strokeWidth="3" />
        <circle cx="122" cy="56" r="32" fill="#E2E8F0" stroke="#FFFFFF" strokeWidth="3" />
        <circle cx="152" cy="84" r="24" fill="#94A3B8" stroke="#E2E8F0" strokeWidth="2" />
        <text x="122" y="62" textAnchor="middle" fill="#475569" fontSize="16" fontWeight="800">999</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 130" className="w-full h-full object-cover" aria-hidden="true">
      <rect width="220" height="130" fill="#2B2118" />
      <g transform="translate(62, 16) rotate(8)">
        <rect width="84" height="104" rx="8" fill="#1F2937" stroke="#9CA3AF" strokeWidth="2" />
        <rect x="10" y="10" width="64" height="20" rx="3" fill="#D1D5DB" />
        <text x="68" y="24" textAnchor="end" fill="#111827" fontSize="11" fontWeight="700" fontFamily="monospace">
          11.664g
        </text>
        {[0, 1, 2].map((r) =>
          [0, 1, 2, 3].map((c) => (
            <rect
              key={`${r}-${c}`}
              x={10 + c * 17}
              y={38 + r * 18}
              width="12"
              height="12"
              rx="2"
              fill={c === 3 ? '#F5B82E' : '#4B5563'}
            />
          ))
        )}
      </g>
    </svg>
  );
};
