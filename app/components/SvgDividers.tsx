export function SupersonicBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <svg
        className="h-full w-full opacity-90"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="sonic-grid"
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 64 0 L 0 0 0 64"
              fill="none"
              stroke="rgba(0, 216, 255, 0.065)"
              strokeWidth="1"
            />
          </pattern>
          <radialGradient id="hero-cyan-glow" cx="72%" cy="42%" r="48%">
            <stop offset="0%" stopColor="#00D8FF" stopOpacity="0.22" />
            <stop offset="45%" stopColor="#1D6BFF" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#040812" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="hero-emerald-glow" cx="22%" cy="68%" r="42%">
            <stop offset="0%" stopColor="#22FF88" stopOpacity="0.14" />
            <stop offset="55%" stopColor="#00D8FF" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#040812" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="speed-streak-cyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00D8FF" stopOpacity="0" />
            <stop offset="50%" stopColor="#00D8FF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#22FF88" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="speed-streak-emerald" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22FF88" stopOpacity="0" />
            <stop offset="50%" stopColor="#22FF88" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#00D8FF" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#sonic-grid)" />
        <rect width="1440" height="900" fill="url(#hero-cyan-glow)" />
        <rect width="1440" height="900" fill="url(#hero-emerald-glow)" />

        {/* Supersonic speed trails */}
        <g className="animate-sonic-drift">
          <line
            x1="-120"
            y1="210"
            x2="520"
            y2="140"
            stroke="url(#speed-streak-cyan)"
            strokeWidth="1.5"
          />
          <line
            x1="820"
            y1="130"
            x2="1540"
            y2="55"
            stroke="url(#speed-streak-emerald)"
            strokeWidth="1.5"
          />
          <line
            x1="120"
            y1="740"
            x2="960"
            y2="650"
            stroke="url(#speed-streak-cyan)"
            strokeWidth="1.2"
          />
          <line
            x1="760"
            y1="820"
            x2="1490"
            y2="740"
            stroke="url(#speed-streak-emerald)"
            strokeWidth="1.5"
          />
        </g>

        {/* Concentric supersonic radar arcs on right */}
        <g
          transform="translate(1060 390)"
          className="animate-sonic-pulse-slow"
          opacity="0.32"
        >
          <circle
            r="220"
            stroke="#00D8FF"
            strokeWidth="1"
            strokeDasharray="8 12"
          />
          <circle
            r="310"
            stroke="#22FF88"
            strokeWidth="0.9"
            strokeDasharray="3 14"
          />
          <circle r="410" stroke="#1D6BFF" strokeWidth="0.7" opacity="0.5" />
        </g>

        {/* Floating telemetry stars */}
        <circle cx="148" cy="176" r="1.8" fill="#00D8FF" opacity="0.65" />
        <circle cx="384" cy="92" r="1.4" fill="#22FF88" opacity="0.6" />
        <circle cx="642" cy="240" r="1.5" fill="#F1F7FF" opacity="0.45" />
        <circle cx="912" cy="128" r="2" fill="#FFD43B" opacity="0.55" />
        <circle cx="1296" cy="212" r="1.8" fill="#22FF88" opacity="0.65" />
        <circle cx="242" cy="610" r="1.5" fill="#00D8FF" opacity="0.45" />
        <circle cx="1180" cy="690" r="1.7" fill="#00D8FF" opacity="0.55" />
      </svg>
    </div>
  );
}

export function SonicWaveDivider({
  flip = false,
  variant = "wave",
  fromColor = "#040812",
  toColor = "#070E1D",
}: {
  flip?: boolean;
  variant?: "wave" | "mach" | "pulse";
  fromColor?: string;
  toColor?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden leading-none select-none"
      style={{ backgroundColor: fromColor }}
    >
      {variant === "wave" && (
        <svg
          className={`block h-12 w-full sm:h-16 md:h-20 ${flip ? "-scale-x-100" : ""}`}
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,38 C240,92 460,4 740,48 C1020,92 1240,18 1440,52 L1440,96 L0,96 Z"
            fill={toColor}
          />
          <path
            d="M0,38 C240,92 460,4 740,48 C1020,92 1240,18 1440,52"
            fill="none"
            stroke="url(#wave-stroke)"
            strokeWidth="2"
          />
          <defs>
            <linearGradient id="wave-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00D8FF" stopOpacity="0.15" />
              <stop offset="35%" stopColor="#00D8FF" stopOpacity="0.7" />
              <stop offset="68%" stopColor="#22FF88" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#00D8FF" stopOpacity="0.15" />
            </linearGradient>
          </defs>
        </svg>
      )}

      {variant === "mach" && (
        <svg
          className={`block h-10 w-full sm:h-14 ${flip ? "-scale-x-100" : ""}`}
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <polygon
            points="0,58 340,58 390,22 980,22 1030,58 1440,58 1440,80 0,80"
            fill={toColor}
          />
          <polyline
            points="0,58 340,58 390,22 980,22 1030,58 1440,58"
            fill="none"
            stroke="#00D8FF"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <line
            x1="430"
            y1="22"
            x2="940"
            y2="22"
            stroke="#22FF88"
            strokeWidth="2.5"
          />
        </svg>
      )}

      {variant === "pulse" && (
        <svg
          className={`block h-12 w-full sm:h-16 ${flip ? "-scale-x-100" : ""}`}
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,45 L510,45 L550,45 L580,14 L615,74 L650,24 L680,58 L710,45 L1440,45 L1440,90 L0,90 Z"
            fill={toColor}
          />
          <path
            d="M0,45 L510,45 L550,45 L580,14 L615,74 L650,24 L680,58 L710,45 L1440,45"
            fill="none"
            stroke="#22FF88"
            strokeOpacity="0.65"
            strokeWidth="1.8"
          />
        </svg>
      )}
    </div>
  );
}

export function SubtleHexPattern({ id = "hex-bg" }: { id?: string }) {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.045]"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id={id}
          width="56"
          height="48"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M28 0 L56 14 L56 34 L28 48 L0 34 L0 14 Z"
            fill="none"
            stroke="#00D8FF"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
