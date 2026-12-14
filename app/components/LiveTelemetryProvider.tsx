"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { TOKEN_CONFIG } from "../lib/constants";

export interface MarketMetrics {
  priceUsd: string;
  priceChange24h: number | null;
  marketCap: string;
  volume24h: string;
  liquidity: string;
  txns24h: string;
  buys24h: number | null;
  sells24h: number | null;
  dexName: string;
  loaded: boolean;
}

const DEFAULT_METRICS: MarketMetrics = {
  priceUsd: "—",
  priceChange24h: null,
  marketCap: "—",
  volume24h: "—",
  liquidity: "—",
  txns24h: "—",
  buys24h: null,
  sells24h: null,
  dexName: "Raydium / Solana",
  loaded: false,
};

const MarketContext = createContext<MarketMetrics>(DEFAULT_METRICS);

function formatCompactUsd(val?: number | null): string {
  if (val === undefined || val === null || Number.isNaN(val)) return "—";
  if (val >= 1_000_000_000) return `$${(val / 1_000_000_000).toFixed(2)}B`;
  if (val >= 1_000_000) return `$${(val / 1_000_000).toFixed(2)}M`;
  if (val >= 1_000) return `$${(val / 1_000).toFixed(1)}K`;
  return `$${val.toFixed(0)}`;
}

function formatPriceUsd(raw?: string): string {
  if (!raw) return "—";
  const num = Number(raw);
  if (Number.isNaN(num)) return "—";
  if (num >= 1) return `$${num.toFixed(4)}`;
  if (num >= 0.01) return `$${num.toFixed(5)}`;
  if (num >= 0.0001) return `$${num.toFixed(6)}`;
  return `$${num.toFixed(8)}`;
}

interface DexPairResponse {
  pair?: DexPair;
  pairs?: DexPair[];
}

interface DexPair {
  priceUsd?: string;
  priceChange?: { h24?: number };
  fdv?: number;
  marketCap?: number;
  volume?: { h24?: number };
  liquidity?: { usd?: number };
  txns?: { h24?: { buys?: number; sells?: number } };
  dexId?: string;
}

export function LiveMarketProvider({ children }: { children: ReactNode }) {
  const [metrics, setMetrics] = useState<MarketMetrics>(DEFAULT_METRICS);

  useEffect(() => {
    let active = true;

    async function fetchTelemetry() {
      try {
        let pair: DexPair | undefined;

        const pairRes = await fetch(
          `https://api.dexscreener.com/latest/dex/pairs/solana/${TOKEN_CONFIG.dexPairId}`,
          { cache: "no-store" }
        );
        if (pairRes.ok) {
          const data: DexPairResponse = await pairRes.json();
          pair = data.pair ?? data.pairs?.[0];
        }

        if (!pair) {
          const tokenRes = await fetch(
            `https://api.dexscreener.com/latest/dex/tokens/${TOKEN_CONFIG.contractAddress}`,
            { cache: "no-store" }
          );
          if (tokenRes.ok) {
            const data: DexPairResponse = await tokenRes.json();
            pair = data.pairs?.[0];
          }
        }

        if (!active || !pair) return;

        const buys = pair.txns?.h24?.buys ?? null;
        const sells = pair.txns?.h24?.sells ?? null;
        const totalTxns =
          buys !== null && sells !== null
            ? (buys + sells).toLocaleString()
            : "—";

        setMetrics({
          priceUsd: formatPriceUsd(pair.priceUsd),
          priceChange24h:
            typeof pair.priceChange?.h24 === "number"
              ? pair.priceChange.h24
              : null,
          marketCap: formatCompactUsd(pair.marketCap ?? pair.fdv),
          volume24h: formatCompactUsd(pair.volume?.h24),
          liquidity: formatCompactUsd(pair.liquidity?.usd),
          txns24h: totalTxns,
          buys24h: buys,
          sells24h: sells,
          dexName: pair.dexId
            ? `${pair.dexId.charAt(0).toUpperCase()}${pair.dexId.slice(1)} · Solana`
            : "Solana DEX",
          loaded: true,
        });
      } catch {
        // Gracefully keep fallback values when offline or rate-limited
      }
    }

    fetchTelemetry();
    const interval = window.setInterval(fetchTelemetry, 30_000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  return (
    <MarketContext.Provider value={metrics}>{children}</MarketContext.Provider>
  );
}

export function useMarketMetrics() {
  return useContext(MarketContext);
}
