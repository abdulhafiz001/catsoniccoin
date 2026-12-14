"use client";

import { TOKEN_CONFIG } from "../lib/constants";
import { useMarketMetrics } from "./LiveTelemetryProvider";
import { ExternalLinkIcon } from "./Icons";

export function LiveMetricsBand() {
  const metrics = useMarketMetrics();

  const changeText =
    metrics.priceChange24h === null
      ? "—"
      : `${metrics.priceChange24h >= 0 ? "+" : ""}${metrics.priceChange24h.toFixed(2)}%`;

  const changeTone =
    metrics.priceChange24h === null
      ? "text-[#F1F7FF]"
      : metrics.priceChange24h >= 0
        ? "text-[#22FF88]"
        : "text-[#FF5C77]";

  const items = [
    { label: "PRICE USD", value: metrics.priceUsd, tone: "text-[#F1F7FF]" },
    { label: "24H CHANGE", value: changeText, tone: changeTone },
    { label: "MARKET CAP", value: metrics.marketCap, tone: "text-[#F1F7FF]" },
    { label: "24H VOLUME", value: metrics.volume24h, tone: "text-[#00D8FF]" },
    { label: "LIQUIDITY", value: metrics.liquidity, tone: "text-[#F1F7FF]" },
    {
      label: "24H TXNS",
      value: metrics.txns24h,
      tone: "text-[#22FF88]",
      sub:
        metrics.buys24h !== null && metrics.sells24h !== null
          ? `${metrics.buys24h}B / ${metrics.sells24h}S`
          : undefined,
    },
  ];

  return (
    <section
      id="metrics"
      className="relative border-t border-[#00D8FF]/12 bg-[#050A16] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#00D8FF]">
              ON-CHAIN TELEMETRY · {metrics.dexName.toUpperCase()}
            </p>
            <h2 className="mt-1 text-2xl font-bold uppercase tracking-[0.04em] text-[#F1F7FF] sm:text-3xl">
              Live Numbers
            </h2>
          </div>

          <a
            href={TOKEN_CONFIG.links.dexscreener}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-[#00D8FF] transition-colors hover:text-[#22FF88]"
          >
            See full pair on DexScreener
            <ExternalLinkIcon className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* 6-column 1px-gapped telemetry readout grid matching WildCatCoin's .readouts */}
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-[#00D8FF]/20 bg-[#00D8FF]/15 sm:grid-cols-3 lg:grid-cols-6">
          {items.map((item) => (
            <div
              key={item.label}
              className="group flex flex-col justify-between bg-[#081021] px-4 py-5 transition-colors duration-200 hover:bg-[#0C1730]"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7D94BA]">
                {item.label}
              </span>
              <div className="mt-3">
                <p
                  className={`font-mono text-lg font-bold tracking-tight sm:text-xl ${item.tone}`}
                >
                  {item.value}
                </p>
                {item.sub ? (
                  <p className="mt-1 font-mono text-[10px] tracking-wider text-[#6E86AD]">
                    {item.sub}
                  </p>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
