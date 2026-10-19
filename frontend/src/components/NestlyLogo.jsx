
function NestlyLogo({ width = 180, showWordmark = true }) {
  return (
    <svg
      viewBox={showWordmark ? "0 0 500 270" : "180 70 140 100"}
      width={width}
      height={showWordmark ? (width * 270) / 500 : (width * 100) / 140}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Nestly logo"
    >
      <defs>
        <filter id="nest-glow">
          <feGaussianBlur stdDeviation="4" />
        </filter>

        <filter id="book-glow">
          <feGaussianBlur stdDeviation="4" />
        </filter>

        <linearGradient id="wordmark-gradient">
          <stop offset="0%" stopColor="#FF6BAE" />
          <stop offset="55%" stopColor="#FF3D80" />
          <stop offset="100%" stopColor="#FFAA70" />
        </linearGradient>

        <filter id="wordmark-glow" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {showWordmark && (
        <rect width="500" height="270" fill="none" />
      )}

      {/* Nest bowl */}
      <path
        d="M 208 122 Q 250 148 292 122"
        fill="none"
        stroke="#F4A250"
        strokeWidth="4"
        strokeLinecap="round"
        filter="url(#nest-glow)"
      />
      <path
        d="M 208 122 Q 250 148 292 122"
        fill="none"
        stroke="#FFD9A8"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Three books */}
      <g filter="url(#book-glow)" opacity="0.75">
        <rect
          x="222.5" y="84" width="11" height="38"
          rx="1" fill="#FF3D80"
          transform="rotate(-12 228 122)"
        />
        <rect
          x="244.5" y="78" width="11" height="44"
          rx="1" fill="#F4A250"
        />
        <rect
          x="266.5" y="84" width="11" height="38"
          rx="1" fill="#FF3D80"
          transform="rotate(12 272 122)"
        />
      </g>

      <rect
        x="222.5" y="84" width="11" height="38"
        rx="1" fill="#FFCCE3"
        transform="rotate(-12 228 122)"
      />
      <rect
        x="244.5" y="78" width="11" height="44"
        rx="1" fill="#FFD9A8"
      />
      <rect
        x="266.5" y="84" width="11" height="38"
        rx="1" fill="#FFCCE3"
        transform="rotate(12 272 122)"
      />

      {showWordmark && (
        <>
          <text
            x="250" y="218"
            textAnchor="middle"
            fontFamily="'Playfair Display', Georgia, serif"
            fontSize="108"
            fontWeight="700"
            letterSpacing="-1"
            fill="#FF3D80"
            filter="url(#wordmark-glow)"
            opacity="0.65"
          >
            Nestly
          </text>

          <text
            x="250" y="218"
            textAnchor="middle"
            fontFamily="'Playfair Display', Georgia, serif"
            fontSize="108"
            fontWeight="700"
            letterSpacing="-1"
            fill="url(#wordmark-gradient)"
          >
            Nestly
          </text>
        </>
      )}
    </svg>
  );
}

export default NestlyLogo;
