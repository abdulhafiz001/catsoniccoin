"use client";

import { useState } from "react";
import { TOKEN_CONFIG } from "../lib/constants";
import { ChartPulseIcon, ExternalLinkIcon } from "./Icons";

export function ChartFacade() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-lg border border-[#00D8FF]/20 bg-[#081021]">
      {!loaded ? (
        <div className="relative flex min-h-[340px] flex-col items-center justify-center px-6 py-14 text-center sm:min-h-[420px]">
          {/* Animated subtle candlestick SVG silhouette backdrop */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
            viewBox="0 0 900 360"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22FF88" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#040812" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,310 L90,295 L170,270 L240,282 L320,230 L410,248 L500,170 L580,190 L670,118 L760,132 L840,68 L900,45 L900,360 L0,360 Z"
              fill="url(#chart-fill)"
            />
            <polyline
              points="0,310 90,295 170,270 240,282 320,230 410,248 500,170 580,190 670,118 760,132 840,68 900,45"
              fill="none"
              stroke="#22FF88"
              strokeWidth="2.5"
            />
          </svg>

          <div className="relative z-10 flex max-w-md flex-col items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#00D8FF]/35 bg-[#0B1730] text-[#22FF88] shadow-[0_0_24px_rgba(0,216,255,0.2)]">
              <ChartPulseIcon className="h-7 w-7" />
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#00D8FF]">
                ON-DEMAND DEXSCREENER FEED
              </p>
              <h3 className="mt-1 text-xl font-bold text-[#F1F7FF] sm:text-2xl">
                Interactive $CATSONIC / SOL Chart
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#95AACB]">
                The chart loads only when you click below, keeping the page
                supersonic on mobile Telegram and X browsers.
              </p>
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setLoaded(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded bg-[#22FF88] px-6 py-3 text-sm font-bold uppercase tracking-[0.08em] text-[#04110A] shadow-[0_0_20px_rgba(34,255,136,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#4DFF9F] hover:shadow-[0_0_28px_rgba(34,255,136,0.5)] active:translate-y-0"
              >
                <ChartPulseIcon className="h-4 w-4" />
                Load Live Chart
              </button>

              <a
                href={TOKEN_CONFIG.links.dexscreener}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-[#00D8FF]/30 bg-[#0B1428] px-5 py-3 text-sm font-semibold uppercase tracking-[0.06em] text-[#EBF4FF] transition-all duration-200 hover:border-[#00D8FF] hover:text-[#00D8FF]"
              >
                Open DexScreener
                <ExternalLinkIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative h-[500px] w-full bg-[#060B17] sm:h-[580px]">
          <iframe
            src={TOKEN_CONFIG.links.dexscreenerEmbed}
            title="Catsonic live DexScreener chart"
            className="h-full w-full border-0"
            loading="lazy"
            allow="clipboard-write"
          />
        </div>
      )}
    </div>
  );
}
