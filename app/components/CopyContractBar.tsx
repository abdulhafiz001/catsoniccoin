"use client";

import { useState, useCallback } from "react";
import { TOKEN_CONFIG } from "../lib/constants";
import { CheckIcon, CopyIcon, ExternalLinkIcon } from "./Icons";

async function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback for restricted webviews
    }
  }

  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function CopyContractBar() {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    const ok = await copyText(TOKEN_CONFIG.contractAddress);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  }, []);

  return (
    <div className="w-full">
      <div className="mb-1.5 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#8EA4C8]">
        <span className="flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#22FF88] shadow-[0_0_8px_#22FF88]" />
          Solana Contract Address (CA)
        </span>
        <span className="hidden text-[#00D8FF] sm:inline">VERIFY BEFORE SWAPPING</span>
      </div>

      <div
        className={`group relative flex flex-col gap-2 rounded-md border bg-[#081021]/95 p-2 transition-all duration-300 sm:flex-row sm:items-center sm:justify-between sm:p-2.5 ${
          copied
            ? "border-[#22FF88]/80 shadow-[0_0_24px_rgba(34,255,136,0.22)]"
            : "border-[#00D8FF]/25 hover:border-[#00D8FF]/55"
        }`}
      >
        <code
          onClick={handleCopy}
          title="Click to copy contract address"
          className="cursor-pointer break-all px-2 py-1 font-mono text-[12px] leading-snug tracking-tight text-[#EBF4FF] select-all sm:truncate sm:text-[13px]"
        >
          {TOKEN_CONFIG.contractAddress}
        </code>

        <div className="relative flex shrink-0 items-center justify-end">
          {/* Floating Copied! Tooltip */}
          <span
            role="status"
            aria-live="polite"
            className={`pointer-events-none absolute -top-10 right-0 z-20 flex items-center gap-1 rounded bg-[#22FF88] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#04110A] shadow-[0_6px_20px_rgba(34,255,136,0.45)] transition-all duration-200 ${
              copied
                ? "translate-y-0 scale-100 opacity-100"
                : "translate-y-2 scale-95 opacity-0"
            }`}
          >
            <CheckIcon className="h-3.5 w-3.5" />
            Copied!
            <span className="absolute -bottom-1 right-5 h-2 w-2 rotate-45 bg-[#22FF88]" />
          </span>

          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.12em] transition-all duration-200 active:scale-95 sm:w-auto ${
              copied
                ? "bg-[#22FF88] text-[#04110A] shadow-[0_0_16px_rgba(34,255,136,0.45)]"
                : "bg-[#00D8FF] text-[#040812] hover:bg-[#3CE6FF] hover:shadow-[0_0_18px_rgba(0,216,255,0.4)]"
            }`}
          >
            {copied ? (
              <>
                <CheckIcon className="h-3.5 w-3.5" />
                COPIED
              </>
            ) : (
              <>
                <CopyIcon className="h-3.5 w-3.5" />
                COPY CA
              </>
            )}
          </button>
        </div>
      </div>

      {/* Verification quick links (matching reference trust bar) */}
      <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#8EA4C8]">
        <span>Check contract on:</span>
        <a
          href={TOKEN_CONFIG.links.solscan}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-medium text-[#00D8FF] transition-colors hover:text-[#22FF88]"
        >
          Solscan
          <ExternalLinkIcon className="h-3 w-3" />
        </a>
        <a
          href={TOKEN_CONFIG.links.rugcheck}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-medium text-[#00D8FF] transition-colors hover:text-[#22FF88]"
        >
          RugCheck
          <ExternalLinkIcon className="h-3 w-3" />
        </a>
        <a
          href={TOKEN_CONFIG.links.dexscreener}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-medium text-[#00D8FF] transition-colors hover:text-[#22FF88]"
        >
          DexScreener
          <ExternalLinkIcon className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}

export function CompactCopyCA({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    const ok = await copyText(TOKEN_CONFIG.contractAddress);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  }, []);

  const shortCA = `${TOKEN_CONFIG.contractAddress.slice(0, 6)}...${TOKEN_CONFIG.contractAddress.slice(-6)}`;

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`relative inline-flex cursor-pointer items-center gap-2 rounded border border-[#00D8FF]/25 bg-[#091326] px-3 py-1.5 font-mono text-xs text-[#D7E8FF] transition-all hover:border-[#22FF88]/60 hover:text-[#22FF88] active:scale-95 ${className}`}
    >
      <span>{shortCA}</span>
      {copied ? (
        <span className="inline-flex items-center gap-1 text-[#22FF88]">
          <CheckIcon className="h-3.5 w-3.5" />
          Copied!
        </span>
      ) : (
        <CopyIcon className="h-3.5 w-3.5 text-[#00D8FF]" />
      )}
    </button>
  );
}
