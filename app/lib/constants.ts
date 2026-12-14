export const TOKEN_CONFIG = {
  name: "Catsonic",
  ticker: "$CATSONIC",
  chain: "Solana",
  tagline:
    "Catsonic is the King of all Cats — generating supersonic speed across the Crypto Jungle.",
  loreHeadline: "Outsmarting Every Cat at Mach 10.",
  contractAddress: "2L9MmmLHktkxn3huhYf1hb5SetQxVh4Qdi93RVKrzVsd",
  dexPairId: "fwrjjecnonkfzhenjarasjfhqlkaecqdlnjbaogw9rf8",
  links: {
    x: "https://www.x.com/catsoniccrypto",
    telegram: "https://t.me/+JDbfcXtG7V5mZjQ0",
    community: "https://t.me/+VNiR_uT-mTVhYWZk",
    dexscreener:
      "https://dexscreener.com/solana/fwrjjecnonkfzhenjarasjfhqlkaecqdlnjbaogw9rf8",
    dexscreenerEmbed:
      "https://dexscreener.com/solana/fwrjjecnonkfzhenjarasjfhqlkaecqdlnjbaogw9rf8?embed=1&loadChartSettings=0&trades=0&tabs=0&info=0&chartLeftToolbar=0&chartTheme=dark&theme=dark&chartStyle=1&chartType=usd&interval=15",
    solscan:
      "https://solscan.io/token/2L9MmmLHktkxn3huhYf1hb5SetQxVh4Qdi93RVKrzVsd",
    rugcheck:
      "https://rugcheck.xyz/tokens/2L9MmmLHktkxn3huhYf1hb5SetQxVh4Qdi93RVKrzVsd",
    jupiter:
      "https://jup.ag/swap/SOL-2L9MmmLHktkxn3huhYf1hb5SetQxVh4Qdi93RVKrzVsd",
  },
  images: {
    mascot: "/images/IMG-20261214-WA0005.jpg",
    jungleSprint: "/images/catsonic-jungle-sprint.jpg",
    kingArena: "/images/catsonic-king-arena.jpg",
    supersonicRun: "/images/added-img.jpg",
  },
} as const;

export const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Metrics", href: "#metrics" },
  { label: "Lore", href: "#lore" },
  { label: "Tokenomics", href: "#tokenomics" },
  { label: "Chart", href: "#chart" },
  { label: "How to Buy", href: "#buy" },
  { label: "Community", href: "#community" },
] as const;

export const TOKENOMICS_CARDS = [
  {
    code: "SUP // 01",
    label: "Total Supply",
    value: "1,000,000,000",
    sublabel: "Fixed supply. Zero inflation.",
    accent: "cyan" as const,
  },
  {
    code: "TAX // 02",
    label: "Buy / Sell Tax",
    value: "0% / 0%",
    sublabel: "Supersonic frictionless swaps.",
    accent: "emerald" as const,
  },
  {
    code: "LIQ // 03",
    label: "Liquidity Pool",
    value: "100% Burned",
    sublabel: "LP locked forever on-chain.",
    accent: "emerald" as const,
  },
  {
    code: "SEC // 04",
    label: "Authorities",
    value: "Revoked",
    sublabel: "Mint & freeze disabled.",
    accent: "gold" as const,
  },
] as const;

export const HOW_TO_BUY_STEPS = [
  {
    step: "01",
    title: "Install a Solana Wallet",
    description:
      "Download Phantom or Solflare from their official site or app store. Write your seed phrase offline on paper — never share it with anyone.",
    badge: "WALLET SETUP",
  },
  {
    step: "02",
    title: "Load Up on SOL",
    description:
      "Purchase SOL on Binance, Coinbase, Bybit, or directly inside Phantom, then withdraw it to your Solana wallet address with a tiny extra buffer for gas.",
    badge: "FUND SOL",
  },
  {
    step: "03",
    title: "Verify the Catsonic CA",
    description:
      "Open DexScreener or Jupiter and paste the official Catsonic contract address below. Double-check the ticker and contract characters before swapping.",
    badge: "VERIFY CA",
  },
  {
    step: "04",
    title: "Swap & Hit Mach Speed",
    description:
      "Choose your SOL amount, confirm the swap in your wallet, and welcome to the fastest pride in the Crypto Jungle. Sub-second Solana finality.",
    badge: "SWAP & HOLD",
  },
] as const;
