"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { LinkedInIcon, WhatsAppIcon, XIcon } from "@/components/layout/social-icons";

export function Share({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent;
  const btn =
    "grid size-11 place-items-center rounded-full border border-border-strong text-fg-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-orange hover:bg-orange hover:text-black";
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-semibold tracking-[0.15em] text-fg-subtle uppercase">Share</span>
      <a
        className={btn}
        aria-label="Share on LinkedIn"
        target="_blank"
        rel="noopener noreferrer"
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`}
      >
        <LinkedInIcon className="size-4" />
      </a>
      <a
        className={btn}
        aria-label="Share on X"
        target="_blank"
        rel="noopener noreferrer"
        href={`https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title)}`}
      >
        <XIcon className="size-4" />
      </a>
      <a
        className={btn}
        aria-label="Share on WhatsApp"
        target="_blank"
        rel="noopener noreferrer"
        href={`https://wa.me/?text=${enc(`${title} ${url}`)}`}
      >
        <WhatsAppIcon className="size-4" />
      </a>
      <button
        type="button"
        className={btn}
        aria-label={copied ? "Link copied" : "Copy link"}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch {}
        }}
      >
        {copied ? <Check className="size-4" /> : <Link2 className="size-4" />}
      </button>
      <span role="status" className="sr-only">
        {copied ? "Link copied to clipboard" : ""}
      </span>
    </div>
  );
}
