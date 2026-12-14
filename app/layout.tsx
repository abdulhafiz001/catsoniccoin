import type { Metadata, Viewport } from "next";
import { Chakra_Petch, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { TOKEN_CONFIG } from "./lib/constants";

const chakraPetch = Chakra_Petch({
  variable: "--font-chakra",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#040812",
  width: "device-width",
  initialScale: 1,
};

function resolveMetadataBase(): URL {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL;

  if (!raw) return new URL("http://localhost:3000");
  return new URL(raw.startsWith("http") ? raw : `https://${raw}`);
}

export const metadata: Metadata = {
  metadataBase: resolveMetadataBase(),
  title: "Catsonic ($CATSONIC) — The King of All Cats on Solana",
  description:
    "Catsonic is the King of all Cats, generating supersonic speed in the Crypto Jungle. Built on Solana with 0% tax and pure community velocity.",
  openGraph: {
    title: "Catsonic ($CATSONIC) — Supersonic King of All Cats on Solana",
    description: TOKEN_CONFIG.tagline,
    images: [{ url: TOKEN_CONFIG.images.mascot, alt: "Catsonic Mascot" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Catsonic ($CATSONIC) — Solana Memecoin",
    description: TOKEN_CONFIG.tagline,
    images: [TOKEN_CONFIG.images.mascot],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${chakraPetch.variable} ${jetbrainsMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#040812] font-sans text-[#F1F7FF] selection:bg-[#22FF88] selection:text-[#04110A]">
        {children}
      </body>
    </html>
  );
}
