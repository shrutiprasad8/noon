"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_INFO } from "@/data/site";
import { useLenisScroll } from "./LenisProvider";

export function Footer() {
  const pathname = usePathname();
  const { scrollTo } = useLenisScroll();

  const handleAnchor = (e: React.MouseEvent, target: string) => {
    if (pathname === "/") {
      e.preventDefault();
      scrollTo(target, -64);
    }
  };

  return (
    <footer className="border-t border-white/10 pt-16 pb-8">
      <div className="noon-container">
        {/* Top info & links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-white/10">
          <div className="md:col-span-6 space-y-3">
            <p className="text-[18px] md:text-[20px] font-normal text-[#f4f4f1]">
              {SITE_INFO.brandTitle}
            </p>
            <p className="text-[14px] md:text-[15px] leading-[1.6] text-[#9b9b96] max-w-xs">
              {SITE_INFO.tagline}
            </p>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-[14px]">
            <Link
              href="/legal/terms"
              className="block text-[#9b9b96] hover:text-[#f4f4f1] transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="/legal/privacy"
              className="block text-[#9b9b96] hover:text-[#f4f4f1] transition-colors"
            >
              Privacy Policy
            </Link>
          </div>

          <div className="md:col-span-2 space-y-2 text-[14px] font-mono tracking-[0.04em] uppercase">
            <Link
              href="/services"
              className="block text-[#c4c4be] hover:text-[#f4f4f1] transition-colors"
            >
              Services
            </Link>
            <Link
              href="/cases"
              className="block text-[#c4c4be] hover:text-[#f4f4f1] transition-colors"
            >
              Cases
            </Link>
            <Link
              href="/#about"
              onClick={(e) => handleAnchor(e, "#about")}
              className="block text-[#c4c4be] hover:text-[#f4f4f1] transition-colors"
            >
              About
            </Link>
            <Link
              href="/#contact"
              onClick={(e) => handleAnchor(e, "#contact")}
              className="block text-[#c4c4be] hover:text-[#f4f4f1] transition-colors"
            >
              Contact
            </Link>
          </div>

          <div className="md:col-span-2 space-y-2 text-[14px]">
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="block text-[#c85a32] underline decoration-[#c85a32]/50 underline-offset-4 hover:decoration-[#c85a32]"
            >
              X/Twitter
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="block text-[#c85a32] underline decoration-[#c85a32]/50 underline-offset-4 hover:decoration-[#c85a32]"
            >
              Instagram
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="block text-[#c85a32] underline decoration-[#c85a32]/50 underline-offset-4 hover:decoration-[#c85a32]"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Giant signature wordmark */}
        <div className="py-10 md:py-14 flex items-center justify-between gap-4 select-none overflow-hidden">
          <svg
            viewBox="0 0 100 100"
            className="w-[10vw] h-[10vw] max-w-[110px] max-h-[110px] text-[#7c7c78] shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
          >
            <line x1="50" y1="8" x2="50" y2="92" />
            <line x1="8" y1="50" x2="92" y2="50" />
            <line x1="20" y1="20" x2="80" y2="80" />
            <line x1="80" y1="20" x2="20" y2="80" />
          </svg>
          <div className="text-[16.5vw] sm:text-[15.5vw] xl:text-[210px] leading-[0.82] tracking-[-0.055em] font-normal">
            <span className="text-[#f4f4f1]">NOON</span>
            <span className="text-[#6e6e6a]">.CO</span>
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[14px] text-[#6e6e6a]">
          <p>{SITE_INFO.copyright}</p>
          <p>{SITE_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
}
