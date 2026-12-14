import Image from "next/image";
import {
  HOW_TO_BUY_STEPS,
  TOKENOMICS_CARDS,
  TOKEN_CONFIG,
} from "./lib/constants";
import { LiveMarketProvider } from "./components/LiveTelemetryProvider";
import { Navbar } from "./components/Navbar";
import { CopyContractBar, CompactCopyCA } from "./components/CopyContractBar";
import { LiveMetricsBand } from "./components/LiveMetricsBand";
import { ChartFacade } from "./components/ChartFacade";
import {
  SonicWaveDivider,
  SubtleHexPattern,
  SupersonicBackdrop,
} from "./components/SvgDividers";
import { ScrollReveal } from "./components/ScrollReveal";
import {
  BoltIcon,
  ChartPulseIcon,
  CrownIcon,
  ExternalLinkIcon,
  FlameIcon,
  ShieldCheckIcon,
  TelegramIcon,
  UsersIcon,
  XSocialIcon,
} from "./components/Icons";

export default function Home() {
  return (
    <LiveMarketProvider>
      <div className="flex min-h-screen flex-col bg-[#040812] text-[#F1F7FF]">
        {/* Skip to content accessibility link (reference best practice) */}
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-[#22FF88] focus:px-4 focus:py-2 focus:font-bold focus:text-[#04110A]"
        >
          Skip to content
        </a>

        {/* Sticky Topbar + Live Telemetry Strip */}
        <Navbar />

        <main className="flex-1">
          {/* ==================== HERO SECTION ==================== */}
          <section
            id="home"
            className="relative overflow-hidden bg-[#040812] pb-16 pt-10 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20"
          >
            <SupersonicBackdrop />

            <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.28fr_1fr] lg:gap-16">
              {/* Mascot Medallion Frame — First on mobile (just like WildCatCoin), Right on desktop */}
              <div className="order-1 flex items-center justify-center lg:order-2">
                <div className="relative flex h-[280px] w-[280px] items-center justify-center sm:h-[360px] sm:w-[360px] lg:h-[410px] lg:w-[410px]">
                  {/* Ambient radial supersonic aura */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(0,216,255,0.34)_0%,rgba(34,255,136,0.18)_45%,rgba(4,8,18,0)_74%)] blur-2xl"
                  />

                  {/* Outer animated SVG supersonic ring */}
                  <svg
                    aria-hidden="true"
                    className="animate-sonic-spin absolute inset-0 h-full w-full"
                    viewBox="0 0 420 420"
                    fill="none"
                  >
                    <circle
                      cx="210"
                      cy="210"
                      r="200"
                      stroke="url(#hero-ring-grad)"
                      strokeWidth="2"
                      strokeDasharray="18 12 6 12"
                    />
                    <defs>
                      <linearGradient
                        id="hero-ring-grad"
                        x1="0"
                        y1="0"
                        x2="420"
                        y2="420"
                      >
                        <stop offset="0%" stopColor="#00D8FF" />
                        <stop offset="50%" stopColor="#22FF88" />
                        <stop offset="100%" stopColor="#1D6BFF" />
                      </linearGradient>
                    </defs>
                  </svg>

                  {/* Counter-rotating inner dashed emerald ring */}
                  <svg
                    aria-hidden="true"
                    className="animate-sonic-spin-reverse absolute inset-5 h-[calc(100%-40px)] w-[calc(100%-40px)]"
                    viewBox="0 0 380 380"
                    fill="none"
                  >
                    <circle
                      cx="190"
                      cy="190"
                      r="182"
                      stroke="#22FF88"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                      strokeDasharray="4 16"
                    />
                  </svg>

                  {/* Mascot Medallion */}
                  <div className="animate-sonic-float relative h-[220px] w-[220px] overflow-hidden rounded-full border-[3px] border-[#00D8FF] bg-[#09142B] shadow-[0_0_55px_rgba(0,216,255,0.35),inset_0_0_24px_rgba(34,255,136,0.2)] sm:h-[290px] sm:w-[290px] lg:h-[324px] lg:w-[324px]">
                    <Image
                      src={TOKEN_CONFIG.images.mascot}
                      alt="Catsonic — the supersonic cobalt-blue King of all Cats"
                      fill
                      sizes="(max-width: 640px) 220px, (max-width: 1024px) 290px, 324px"
                      className="object-cover object-center transition-transform duration-500 hover:scale-105"
                      priority
                    />
                  </div>

                  {/* Floating HUD Chips */}
                  <div className="absolute -right-1 top-6 flex items-center gap-1.5 rounded border border-[#FFD43B]/45 bg-[#081021]/95 px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#FFD43B] shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:right-2 sm:top-8">
                    <CrownIcon className="h-3.5 w-3.5" />
                    KING OF CATS
                  </div>

                  <div className="absolute -left-1 bottom-7 flex items-center gap-1.5 rounded border border-[#22FF88]/45 bg-[#081021]/95 px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#22FF88] shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:bottom-9 sm:left-2">
                    <BoltIcon className="h-3.5 w-3.5" />
                    MACH 10 · SOL
                  </div>
                </div>
              </div>

              {/* Hero Copy & CTAs — Second on mobile, Left on desktop */}
              <div className="order-2 flex flex-col items-start lg:order-1">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8EA4C8]">
                  SOLANA · SUPERSONIC · MEMECOIN
                </p>

                <h1 className="mt-3 text-5xl font-bold uppercase leading-[0.95] tracking-[0.02em] text-[#F1F7FF] sm:text-6xl lg:text-7xl">
                  CAT
                  <span className="bg-gradient-to-r from-[#00D8FF] via-[#22FF88] to-[#00D8FF] bg-clip-text text-transparent">
                    SONIC
                  </span>
                </h1>

                {/* Ticker & Crown Badges */}
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded border border-[#00D8FF]/35 bg-[#0A152C] px-3 py-1 font-mono text-sm font-bold tracking-wider text-[#00D8FF]">
                    {TOKEN_CONFIG.ticker}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded border border-[#22FF88]/30 bg-[#071C19] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#22FF88]">
                    <BoltIcon className="h-3.5 w-3.5" />
                    Supersonic Speed in the Crypto Jungle
                  </span>
                </div>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B2C6E4] sm:text-lg">
                  <strong className="font-semibold text-[#F1F7FF]">
                    Catsonic is the King of all Cats
                  </strong>{" "}
                  — built to outsmart every sluggish copycat in the Crypto Space
                  with raw supersonic speed. No bloated promises, no slow paws:
                  just pure Solana velocity, community energy, and full on-chain
                  transparency on one screen.
                </p>

                {/* Interactive Copyable Contract Address Bar */}
                <div className="mt-7 w-full max-w-xl">
                  <CopyContractBar />
                </div>

                {/* Primary & Secondary CTAs */}
                <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
                  <a
                    href={TOKEN_CONFIG.links.dexscreener}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 rounded bg-[#22FF88] px-6 py-3.5 text-sm font-bold uppercase tracking-[0.1em] text-[#04110A] shadow-[0_0_24px_rgba(34,255,136,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#4DFF9F] hover:shadow-[0_0_32px_rgba(34,255,136,0.55)] active:translate-y-0"
                  >
                    <BoltIcon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
                    Buy on DexScreener
                  </a>

                  <a
                    href="#buy"
                    className="inline-flex items-center justify-center gap-2 rounded border border-[#00D8FF]/35 bg-[#091326] px-6 py-3.5 text-sm font-bold uppercase tracking-[0.1em] text-[#F1F7FF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00D8FF] hover:bg-[#0D1B36] hover:text-[#00D8FF] active:translate-y-0"
                  >
                    How to Buy, Step by Step
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* ==================== LIVE NUMBERS TELEMETRY ==================== */}
          <LiveMetricsBand />

          <SonicWaveDivider
            variant="wave"
            fromColor="#050A16"
            toColor="#070E1E"
          />

          {/* ==================== ABOUT / LORE SECTION ==================== */}
          <section
            id="lore"
            className="relative overflow-hidden bg-[#070E1E] py-16 sm:py-24"
          >
            <SubtleHexPattern id="lore-hex" />

            <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
              <ScrollReveal>
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.08fr_1fr] lg:gap-16">
                  {/* Storytelling Copy */}
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#22FF88]">
                      THE LEGEND · CRYPTO JUNGLE LORE
                    </p>
                    <h2 className="mt-2 text-3xl font-bold uppercase leading-tight tracking-[0.03em] text-[#F1F7FF] sm:text-4xl">
                      {TOKEN_CONFIG.loreHeadline}
                    </h2>

                    <div className="mt-6 space-y-4 text-base leading-relaxed text-[#A5BAD9]">
                      <p>
                        The Crypto Jungle has always been crowded with sleepy
                        cats chasing yesterday&apos;s meta. While they nap on
                        slow chains and wait for stale pumps,{" "}
                        <span className="font-semibold text-[#F1F7FF]">
                          Catsonic
                        </span>{" "}
                        cracked the sound barrier on Solana and claimed the
                        throne before anyone else could blink.
                      </p>
                      <p>
                        Charged with electric cobalt fur, neon emerald vision,
                        and zero friction, Catsonic outsmarts the other cats in
                        the Crypto Space through sheer supersonic speed. Every
                        block is a racetrack; every sonic ring is a signal that
                        the King of all Cats is already three laps ahead.
                      </p>
                      <p className="border-l-2 border-[#22FF88] pl-4 font-medium text-[#E5F2FF]">
                        Other cats chase the laser dot. Catsonic{" "}
                        <span className="text-[#22FF88]">is</span> the sonic
                        boom.
                      </p>
                    </div>

                    {/* Lore Trait Strip */}
                    <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <div className="rounded border border-[#00D8FF]/20 bg-[#0A1429]/90 p-4 transition-all duration-200 hover:border-[#00D8FF]/60">
                        <BoltIcon className="h-5 w-5 text-[#00D8FF]" />
                        <h3 className="mt-2.5 text-sm font-bold uppercase tracking-wider text-[#F1F7FF]">
                          Mach Speed
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#8EA4C8]">
                          Built on Solana for 400ms block speed and instant
                          swaps.
                        </p>
                      </div>

                      <div className="rounded border border-[#FFD43B]/20 bg-[#0A1429]/90 p-4 transition-all duration-200 hover:border-[#FFD43B]/60">
                        <CrownIcon className="h-5 w-5 text-[#FFD43B]" />
                        <h3 className="mt-2.5 text-sm font-bold uppercase tracking-wider text-[#F1F7FF]">
                          King of Cats
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#8EA4C8]">
                          Outsmarting slow memes with unmistakable iconic
                          identity.
                        </p>
                      </div>

                      <div className="rounded border border-[#22FF88]/20 bg-[#0A1429]/90 p-4 transition-all duration-200 hover:border-[#22FF88]/60">
                        <UsersIcon className="h-5 w-5 text-[#22FF88]" />
                        <h3 className="mt-2.5 text-sm font-bold uppercase tracking-wider text-[#F1F7FF]">
                          Jungle Pride
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#8EA4C8]">
                          100% community-fueled momentum across X and Telegram.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Lore Artwork Showcase */}
                  <div className="relative">
                    <div className="group relative overflow-hidden rounded-lg border border-[#00D8FF]/30 bg-[#081021] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
                      {/* Corner HUD brackets */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-0 top-0 z-20 h-5 w-5 border-l-2 border-t-2 border-[#22FF88]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-0 right-0 z-20 h-5 w-5 border-b-2 border-r-2 border-[#00D8FF]"
                      />

                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded">
                        <Image
                          src={TOKEN_CONFIG.images.jungleSprint}
                          alt="Catsonic sprinting at supersonic speed through the Crypto Jungle"
                          fill
                          sizes="(max-width: 1024px) 100vw, 540px"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040812]/80 via-transparent to-transparent" />
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em]">
                          <span className="rounded bg-[#040812]/85 px-2.5 py-1 text-[#22FF88] backdrop-blur-sm">
                            VELOCITY // SUPERSONIC
                          </span>
                          <span className="rounded bg-[#040812]/85 px-2.5 py-1 text-[#00D8FF] backdrop-blur-sm">
                            CRYPTO JUNGLE
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </section>

          <SonicWaveDivider
            variant="mach"
            fromColor="#070E1E"
            toColor="#040812"
          />

          {/* ==================== TOKENOMICS SECTION ==================== */}
          <section
            id="tokenomics"
            className="relative bg-[#040812] py-16 sm:py-24"
          >
            <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
              <ScrollReveal>
                <div className="max-w-2xl">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#00D8FF]">
                    CLEAN &amp; TRANSPARENT SPECS
                  </p>
                  <h2 className="mt-2 text-3xl font-bold uppercase tracking-[0.03em] text-[#F1F7FF] sm:text-4xl">
                    Tokenomics
                  </h2>
                  <p className="mt-3 text-base text-[#95AACB]">
                    Zero gimmicks, zero hidden taxes. Designed for pure
                    community-driven trading velocity on Solana — verify every
                    metric on-chain yourself.
                  </p>
                </div>

                {/* 4-Card Tokenomics Grid */}
                <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {TOKENOMICS_CARDS.map((card) => {
                    const accentColor =
                      card.accent === "emerald"
                        ? "text-[#22FF88] border-[#22FF88]/25 hover:border-[#22FF88]/65"
                        : card.accent === "gold"
                          ? "text-[#FFD43B] border-[#FFD43B]/25 hover:border-[#FFD43B]/65"
                          : "text-[#00D8FF] border-[#00D8FF]/25 hover:border-[#00D8FF]/65";

                    return (
                      <div
                        key={card.code}
                        className={`group relative overflow-hidden rounded-md border bg-[#081021] p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-[#0B162C] ${accentColor}`}
                      >
                        <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.15em] text-[#6E86AD]">
                          <span>{card.code}</span>
                          {card.accent === "emerald" ? (
                            <FlameIcon className="h-4 w-4 text-[#22FF88]" />
                          ) : card.accent === "gold" ? (
                            <ShieldCheckIcon className="h-4 w-4 text-[#FFD43B]" />
                          ) : (
                            <BoltIcon className="h-4 w-4 text-[#00D8FF]" />
                          )}
                        </div>
                        <p className="mt-5 font-mono text-xs uppercase tracking-[0.12em] text-[#95AACB]">
                          {card.label}
                        </p>
                        <p className="mt-1.5 text-2xl font-bold tracking-tight sm:text-3xl">
                          {card.value}
                        </p>
                        <p className="mt-2 text-xs text-[#8EA4C8]">
                          {card.sublabel}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </ScrollReveal>

              {/* Split Allocation & Arena Showcase (mirrors WildCatCoin #about split) */}
              <ScrollReveal delayMs={100}>
                <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[1fr_1.15fr]">
                  {/* King Arena Artwork Card */}
                  <div className="relative overflow-hidden rounded-md border border-[#00D8FF]/20 bg-[#081021] p-2">
                    <div className="relative h-full min-h-[260px] w-full overflow-hidden rounded">
                      <Image
                        src={TOKEN_CONFIG.images.kingArena}
                        alt="Catsonic crowned King of All Cats atop glowing holographic Solana rings"
                        fill
                        sizes="(max-width: 1024px) 100vw, 520px"
                        className="object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040812]/85 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FFD43B]">
                          CROWNED ON SOLANA
                        </p>
                        <p className="mt-1 text-lg font-bold text-[#F1F7FF]">
                          Fair Launch. Zero Insider Baggage.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Crisp 1px-gapped Facts & Distribution Breakdown */}
                  <div className="flex flex-col justify-between rounded-md border border-[#00D8FF]/20 bg-[#081021] p-6 sm:p-8">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#22FF88]">
                        ON-CHAIN DISTRIBUTION BREAKDOWN
                      </p>
                      <h3 className="mt-1.5 text-xl font-bold uppercase tracking-wide text-[#F1F7FF]">
                        Built for Maximum Speed &amp; Fairness
                      </h3>

                      {/* Visual Allocation Bars */}
                      <div className="mt-6 space-y-5">
                        <div>
                          <div className="mb-1.5 flex items-center justify-between font-mono text-xs">
                            <span className="text-[#D8E7FF]">
                              COMMUNITY &amp; LIQUIDITY POOL
                            </span>
                            <span className="font-bold text-[#22FF88]">
                              100%
                            </span>
                          </div>
                          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#0E1B36]">
                            <div className="h-full w-full rounded-full bg-gradient-to-r from-[#00D8FF] to-[#22FF88]" />
                          </div>
                        </div>

                        <div>
                          <div className="mb-1.5 flex items-center justify-between font-mono text-xs">
                            <span className="text-[#95AACB]">
                              BUY / SELL TAX
                            </span>
                            <span className="font-bold text-[#00D8FF]">0%</span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-[#0E1B36]">
                            <div className="h-full w-[4%] rounded-full bg-[#00D8FF]/40" />
                          </div>
                        </div>

                        <div>
                          <div className="mb-1.5 flex items-center justify-between font-mono text-xs">
                            <span className="text-[#95AACB]">
                              PRESALE / VC ALLOCATION
                            </span>
                            <span className="font-bold text-[#FFD43B]">0%</span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-[#0E1B36]">
                            <div className="h-full w-[4%] rounded-full bg-[#FFD43B]/40" />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Verification Strip */}
                    <div className="mt-8 flex flex-col gap-3 border-t border-[#00D8FF]/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <span className="font-mono text-xs text-[#8EA4C8]">
                        Inspect holder distribution &amp; authorities directly:
                      </span>
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={TOKEN_CONFIG.links.solscan}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded border border-[#00D8FF]/30 bg-[#0B1730] px-3 py-1.5 font-mono text-xs font-semibold text-[#00D8FF] transition-colors hover:border-[#22FF88] hover:text-[#22FF88]"
                        >
                          Solscan
                          <ExternalLinkIcon className="h-3 w-3" />
                        </a>
                        <a
                          href={TOKEN_CONFIG.links.rugcheck}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded border border-[#00D8FF]/30 bg-[#0B1730] px-3 py-1.5 font-mono text-xs font-semibold text-[#00D8FF] transition-colors hover:border-[#22FF88] hover:text-[#22FF88]"
                        >
                          RugCheck
                          <ExternalLinkIcon className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </section>

          <SonicWaveDivider
            variant="pulse"
            fromColor="#040812"
            toColor="#070E1E"
          />

          {/* ==================== LIVE CHART SECTION ==================== */}
          <section id="chart" className="bg-[#070E1E] py-16 sm:py-24">
            <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
              <ScrollReveal>
                <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#22FF88]">
                      REAL-TIME MARKET ACTION
                    </p>
                    <h2 className="mt-1.5 text-3xl font-bold uppercase tracking-[0.03em] text-[#F1F7FF] sm:text-4xl">
                      The Chart
                    </h2>
                  </div>
                  <a
                    href={TOKEN_CONFIG.links.jupiter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-[#00D8FF] transition-colors hover:text-[#22FF88]"
                  >
                    Quick Swap via Jupiter
                    <ExternalLinkIcon className="h-3.5 w-3.5" />
                  </a>
                </div>

                <ChartFacade />
              </ScrollReveal>
            </div>
          </section>

          <SonicWaveDivider
            variant="wave"
            flip
            fromColor="#070E1E"
            toColor="#040812"
          />

          {/* ==================== HOW TO BUY SECTION ==================== */}
          <section id="buy" className="bg-[#040812] py-16 sm:py-24">
            <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
              <ScrollReveal>
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                  <div className="max-w-2xl">
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#00D8FF]">
                      BEGINNER QUICKSTART · 4 STEPS
                    </p>
                    <h2 className="mt-1.5 text-3xl font-bold uppercase tracking-[0.03em] text-[#F1F7FF] sm:text-4xl">
                      How to Buy $CATSONIC
                    </h2>
                    <p className="mt-2.5 text-base text-[#95AACB]">
                      From fresh Solana wallet to holding the King of all Cats
                      in under two minutes.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-[#7D94BA]">
                      CA:
                    </span>
                    <CompactCopyCA />
                  </div>
                </div>

                {/* 4-Column Step Grid (matching WildCatCoin .steps 4-col blueprint) */}
                <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {HOW_TO_BUY_STEPS.map((item) => (
                    <div
                      key={item.step}
                      className="group relative flex flex-col justify-between rounded-md border border-[#00D8FF]/18 bg-[#081021] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#22FF88]/55 hover:bg-[#0B162D]"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-3xl font-bold tracking-tight text-[#22FF88]/90 transition-colors group-hover:text-[#22FF88]">
                            {item.step}
                          </span>
                          <span className="rounded border border-[#00D8FF]/25 bg-[#0D1A33] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#00D8FF]">
                            {item.badge}
                          </span>
                        </div>

                        <h3 className="mt-5 text-lg font-bold tracking-wide text-[#F1F7FF]">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#95AACB]">
                          {item.description}
                        </p>
                      </div>

                      {item.step === "03" && (
                        <div className="mt-5 pt-3 border-t border-[#00D8FF]/12">
                          <CompactCopyCA className="w-full justify-between" />
                        </div>
                      )}

                      {item.step === "04" && (
                        <div className="mt-5 pt-3 border-t border-[#00D8FF]/12">
                          <a
                            href={TOKEN_CONFIG.links.dexscreener}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-full items-center justify-center gap-1.5 rounded bg-[#22FF88] px-3 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#04110A] transition-all hover:bg-[#4DFF9F]"
                          >
                            Trade on DexScreener
                            <ExternalLinkIcon className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </section>

          <SonicWaveDivider
            variant="mach"
            flip
            fromColor="#040812"
            toColor="#070E1E"
          />

          {/* ==================== COMMUNITY SECTION ==================== */}
          <section
            id="community"
            className="relative overflow-hidden bg-[#070E1E] py-16 sm:py-24"
          >
            <SubtleHexPattern id="comm-hex" />

            <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
              <ScrollReveal>
                <div className="grid grid-cols-1 items-center gap-8 rounded-lg border border-[#00D8FF]/20 bg-[#081021]/90 p-5 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#22FF88]">
                      JOIN THE PRIDE · OFFICIAL CHANNELS
                    </p>
                    <h2 className="mt-1.5 text-3xl font-bold uppercase tracking-[0.03em] text-[#F1F7FF] sm:text-4xl">
                      Run With the Jungle
                    </h2>
                    <p className="mt-3 max-w-xl text-base leading-relaxed text-[#95AACB]">
                      Memes, raids, alpha drops, and supersonic community
                      energy. Strap in and keep pace with the fastest cat on
                      Solana — only trust the official Catsonic links below.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href={TOKEN_CONFIG.links.telegram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded bg-[#22FF88] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-[#04110A] shadow-[0_0_18px_rgba(34,255,136,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#4DFF9F]"
                      >
                        <TelegramIcon className="h-4 w-4" />
                        Join Telegram
                      </a>
                      <a
                        href={TOKEN_CONFIG.links.x}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded border border-[#00D8FF]/35 bg-[#0A152B] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-[#F1F7FF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00D8FF] hover:text-[#00D8FF]"
                      >
                        <XSocialIcon className="h-3.5 w-3.5" />
                        Follow @catsoniccrypto
                      </a>
                    </div>
                  </div>

                  {/* Featured Catsonic Action Artwork (added-img.jpg) */}
                  <div className="group relative mx-auto w-full max-w-[340px] overflow-hidden rounded-lg border border-[#00D8FF]/35 bg-[#050B18] p-1.5 shadow-[0_18px_45px_rgba(0,0,0,0.5)]">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 top-0 z-20 h-4 w-4 border-l-2 border-t-2 border-[#22FF88]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 right-0 z-20 h-4 w-4 border-b-2 border-r-2 border-[#FFD43B]"
                    />
                    <div className="relative aspect-square w-full overflow-hidden rounded">
                      <Image
                        src={TOKEN_CONFIG.images.supersonicRun}
                        alt="Catsonic sprinting at supersonic speed past golden rings"
                        fill
                        sizes="(max-width: 1024px) 340px, 340px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040812]/70 via-transparent to-transparent" />
                      <span className="absolute bottom-2.5 left-2.5 rounded bg-[#040812]/85 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#FFD43B] backdrop-blur-sm">
                        FULL SPEED // $CATSONIC
                      </span>
                    </div>
                  </div>
                </div>

                {/* 4-Column Social Card Grid (matching WildCatCoin .links-grid) */}
                <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <a
                    href={TOKEN_CONFIG.links.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-md border border-[#00D8FF]/20 bg-[#081021] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#00D8FF] hover:bg-[#0D1A33] hover:shadow-[0_12px_30px_rgba(0,216,255,0.14)]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded border border-[#00D8FF]/25 bg-[#0C1933] text-[#F1F7FF] transition-colors group-hover:border-[#00D8FF] group-hover:text-[#00D8FF]">
                        <XSocialIcon className="h-5 w-5" />
                      </div>
                      <ExternalLinkIcon className="h-4 w-4 text-[#6E86AD] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#00D8FF]" />
                    </div>
                    <div className="mt-6">
                      <h3 className="text-lg font-bold text-[#F1F7FF]">
                        X / Twitter
                      </h3>
                      <p className="mt-1 text-sm text-[#8EA4C8]">
                        @catsoniccrypto — announcements, memes &amp; raids.
                      </p>
                    </div>
                  </a>

                  <a
                    href={TOKEN_CONFIG.links.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-md border border-[#00D8FF]/20 bg-[#081021] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#00D8FF] hover:bg-[#0D1A33] hover:shadow-[0_12px_30px_rgba(0,216,255,0.14)]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded border border-[#00D8FF]/25 bg-[#0C1933] text-[#00D8FF] transition-colors group-hover:border-[#00D8FF]">
                        <TelegramIcon className="h-5 w-5" />
                      </div>
                      <ExternalLinkIcon className="h-4 w-4 text-[#6E86AD] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#00D8FF]" />
                    </div>
                    <div className="mt-6">
                      <h3 className="text-lg font-bold text-[#F1F7FF]">
                        Telegram Main
                      </h3>
                      <p className="mt-1 text-sm text-[#8EA4C8]">
                        Official Catsonic broadcast &amp; live updates.
                      </p>
                    </div>
                  </a>

                  <a
                    href={TOKEN_CONFIG.links.community}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-md border border-[#22FF88]/20 bg-[#081021] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#22FF88] hover:bg-[#0B1D27] hover:shadow-[0_12px_30px_rgba(34,255,136,0.15)]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded border border-[#22FF88]/30 bg-[#09211D] text-[#22FF88]">
                        <UsersIcon className="h-5 w-5" />
                      </div>
                      <ExternalLinkIcon className="h-4 w-4 text-[#6E86AD] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#22FF88]" />
                    </div>
                    <div className="mt-6">
                      <h3 className="text-lg font-bold text-[#F1F7FF]">
                        Jungle Community
                      </h3>
                      <p className="mt-1 text-sm text-[#8EA4C8]">
                        24/7 holder chat, memes &amp; community lounge.
                      </p>
                    </div>
                  </a>

                  <a
                    href={TOKEN_CONFIG.links.dexscreener}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-md border border-[#FFD43B]/20 bg-[#081021] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#FFD43B] hover:bg-[#141A2B] hover:shadow-[0_12px_30px_rgba(255,212,59,0.12)]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded border border-[#FFD43B]/30 bg-[#1B1912] text-[#FFD43B]">
                        <ChartPulseIcon className="h-5 w-5" />
                      </div>
                      <ExternalLinkIcon className="h-4 w-4 text-[#6E86AD] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FFD43B]" />
                    </div>
                    <div className="mt-6">
                      <h3 className="text-lg font-bold text-[#F1F7FF]">
                        DexScreener
                      </h3>
                      <p className="mt-1 text-sm text-[#8EA4C8]">
                        Live candles, liquidity depth &amp; trade history.
                      </p>
                    </div>
                  </a>
                </div>
              </ScrollReveal>

              {/* Risk Notice / Meme Coin Disclaimer */}
              <div className="mt-14 rounded-md border border-[#00D8FF]/15 bg-[#050B18]/90 p-6">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#8EA4C8]">
                  RISK NOTICE &amp; DISCLAIMER
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#7188AE] sm:text-sm">
                  $CATSONIC is a community-driven meme coin on the Solana
                  blockchain created purely for entertainment and culture, with
                  no intrinsic value, no formal financial backing, and no
                  expectation of financial return. Nothing on this website
                  constitutes financial, legal, or investment advice.
                  Cryptocurrency and meme coins are highly volatile — only
                  participate with funds you can afford to lose completely, and
                  always verify the exact contract address (
                  <span className="font-mono text-[#A6BEE0]">
                    {TOKEN_CONFIG.contractAddress}
                  </span>
                  ) before signing any transaction.
                </p>
              </div>
            </div>
          </section>
        </main>

        {/* ==================== FOOTER ==================== */}
        <footer className="border-t border-[#00D8FF]/15 bg-[#040812] py-10">
          <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
            <div className="flex items-center gap-3">
              <div className="relative h-9 w-9 overflow-hidden rounded-full border border-[#00D8FF]/60">
                <Image
                  src={TOKEN_CONFIG.images.mascot}
                  alt="Catsonic footer logo"
                  fill
                  sizes="36px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-bold tracking-[0.06em] text-[#F1F7FF]">
                  CAT<span className="text-[#00D8FF]">SONIC</span>{" "}
                  <span className="font-mono text-xs font-normal text-[#6E86AD]">
                    $CATSONIC
                  </span>
                </p>
                <p className="text-xs text-[#6E86AD]">
                  King of all Cats · Supersonic Speed on Solana
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <CompactCopyCA />
              <a
                href={TOKEN_CONFIG.links.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Catsonic on X"
                className="flex h-8 w-8 items-center justify-center rounded border border-[#00D8FF]/20 bg-[#081021] text-[#8EA4C8] transition-colors hover:border-[#00D8FF] hover:text-[#00D8FF]"
              >
                <XSocialIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={TOKEN_CONFIG.links.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Catsonic Telegram"
                className="flex h-8 w-8 items-center justify-center rounded border border-[#00D8FF]/20 bg-[#081021] text-[#8EA4C8] transition-colors hover:border-[#00D8FF] hover:text-[#00D8FF]"
              >
                <TelegramIcon className="h-4 w-4" />
              </a>
              <a
                href={TOKEN_CONFIG.links.community}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Catsonic Community"
                className="flex h-8 w-8 items-center justify-center rounded border border-[#00D8FF]/20 bg-[#081021] text-[#8EA4C8] transition-colors hover:border-[#22FF88] hover:text-[#22FF88]"
              >
                <UsersIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </LiveMarketProvider>
  );
}
