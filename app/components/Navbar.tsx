"use client";

import { useState } from "react";
import Image from "next/image";
import { NAV_ITEMS, TOKEN_CONFIG } from "../lib/constants";
import { useMarketMetrics } from "./LiveTelemetryProvider";
import { BoltIcon, CloseIcon, MenuIcon } from "./Icons";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const metrics = useMarketMetrics();

  const changeColor =
    metrics.priceChange24h === null
      ? "text-[#EBF4FF]"
      : metrics.priceChange24h >= 0
        ? "text-[#22FF88]"
        : "text-[#FF5C77]";

  const changeLabel =
    metrics.priceChange24h === null
      ? "—"
      : `${metrics.priceChange24h >= 0 ? "+" : ""}${metrics.priceChange24h.toFixed(2)}%`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#00D8FF]/15 bg-[#040812]/90 backdrop-blur-md">
      {/* Main Nav Row */}
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6"
      >
        {/* Brand */}
        <a
          href="#home"
          className="group flex shrink-0 items-center gap-2.5 focus:outline-none"
        >
          <div className="relative h-9 w-9 overflow-hidden rounded-full border-2 border-[#00D8FF]/80 shadow-[0_0_14px_rgba(0,216,255,0.4)] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#22FF88]">
            <Image
              src={TOKEN_CONFIG.images.mascot}
              alt="Catsonic emblem"
              fill
              sizes="36px"
              className="object-cover"
              priority
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold tracking-[0.06em] text-[#F1F7FF]">
              CAT<span className="text-[#00D8FF]">SONIC</span>
            </span>
            <span className="hidden rounded border border-[#00D8FF]/25 bg-[#0A152B] px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-widest text-[#8EA4C8] sm:inline-block">
              SOLANA
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-sm font-medium tracking-wide text-[#95AACB] transition-colors duration-200 hover:text-[#22FF88]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={TOKEN_CONFIG.links.dexscreener}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded bg-[#22FF88] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#04110A] shadow-[0_0_16px_rgba(34,255,136,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#4DFF9F] hover:shadow-[0_0_24px_rgba(34,255,136,0.5)] active:translate-y-0 sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.08em]"
          >
            <BoltIcon className="h-3.5 w-3.5 shrink-0" />
            <span>Buy $CATSONIC</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded border border-[#00D8FF]/25 bg-[#091224] text-[#EBF4FF] transition-colors hover:border-[#22FF88] hover:text-[#22FF88] lg:hidden"
          >
            {menuOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`overflow-hidden border-t border-[#00D8FF]/15 bg-[#050B18] transition-all duration-300 lg:hidden ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 border-t-0 opacity-0"
        }`}
      >
        <ul className="mx-auto flex max-w-[1200px] flex-col gap-1 px-4 py-3">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded px-3 py-2.5 text-sm font-semibold tracking-wide text-[#B7CAE6] transition-colors hover:bg-[#0D1A33] hover:text-[#22FF88]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Live Telemetry Ticker Strip (Blueprint feature from WildCatCoin) */}
      <div className="border-t border-[#00D8FF]/15 bg-[#060C1A]/95">
        <div className="mx-auto flex max-w-[1200px] items-stretch overflow-x-auto no-scrollbar">
          <TelemetryPill label="PRICE" value={metrics.priceUsd} />
          <TelemetryPill
            label="24H"
            value={changeLabel}
            valueClass={changeColor}
          />
          <TelemetryPill label="MARKET CAP" value={metrics.marketCap} />
          <TelemetryPill label="24H VOL" value={metrics.volume24h} />
          <TelemetryPill label="LIQUIDITY" value={metrics.liquidity} />
          <TelemetryPill
            label="SPEED"
            value="MACH 10"
            valueClass="text-[#00D8FF]"
            last
          />
        </div>
      </div>
    </header>
  );
}

function TelemetryPill({
  label,
  value,
  valueClass = "text-[#F1F7FF]",
  last = false,
}: {
  label: string;
  value: string;
  valueClass?: string;
  last?: boolean;
}) {
  return (
    <div
      className={`flex shrink-0 items-center gap-2.5 px-4 py-2 font-mono text-[11px] tracking-[0.1em] ${
        last ? "" : "border-r border-[#00D8FF]/12"
      }`}
    >
      <span className="text-[#6E86AD]">{label}</span>
      <span className={`font-bold ${valueClass}`}>{value}</span>
    </div>
  );
}
