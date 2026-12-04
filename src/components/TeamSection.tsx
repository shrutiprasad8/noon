"use client";

import { useEffect, useRef, useState } from "react";
import { TEAM_MEMBERS } from "@/data/site";

export function TeamSection() {
  const marqueeRef = useRef<HTMLUListElement | null>(null);
  const [cloneCount, setCloneCount] = useState<number>(5);

  useEffect(() => {
    const root = document.documentElement;
    const marqueeContent = marqueeRef.current;
    if (!marqueeContent) return;

    const updateMarqueeVars = () => {
      const raw = getComputedStyle(root)
        .getPropertyValue("--team-marquee-elements-displayed")
        .trim();
      const displayed = parseInt(raw, 10);
      const validDisplayed =
        Number.isFinite(displayed) && displayed > 0 ? displayed : 5;

      root.style.setProperty(
        "--team-marquee-elements",
        String(TEAM_MEMBERS.length)
      );
      setCloneCount(Math.min(validDisplayed, TEAM_MEMBERS.length));
    };

    updateMarqueeVars();
    window.addEventListener("resize", updateMarqueeVars);
    return () => window.removeEventListener("resize", updateMarqueeVars);
  }, []);

  const marqueeItems = [
    ...TEAM_MEMBERS.map((m) => ({ ...m, key: `orig-${m.id}` })),
    ...TEAM_MEMBERS.slice(0, cloneCount).map((m, idx) => ({
      ...m,
      key: `clone-${idx}-${m.id}`,
    })),
  ];

  return (
    <section id="team" className="py-20 md:py-28 overflow-x-clip">
      <div className="noon-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 md:mb-16 items-end">
          <div className="lg:col-span-6">
            <h2 className="text-5xl sm:text-6xl lg:text-[80px] xl:text-[82px] leading-[1.01] tracking-[-0.04em] font-normal">
              <span className="text-[#f4f4f1] block">Clear roles,</span>
              <span className="text-[#7c7c78] block">direct access</span>
            </h2>
          </div>

          <div className="lg:col-span-6 lg:pl-8 max-w-lg space-y-3">
            <span className="font-mono text-[14px] uppercase tracking-[0.12em] text-[#7c7c78] block">
              Team
            </span>
            <p className="text-[16px] md:text-[19px] leading-[1.6] text-[#c4c4be]">
              We keep our team intentionally small, so every client works
              directly with senior consultants. No layers, no hand-offs — just
              partners who stay involved.
            </p>
          </div>
        </div>

        {/* Team Member Infinite Marquee */}
        <div className="team-marquee" aria-label="Team members marquee">
          <ul ref={marqueeRef} className="team-marquee-content">
            {marqueeItems.map((member) => (
              <li key={member.key}>
                <a
                  href={member.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative block aspect-[3/4] rounded-2xl overflow-hidden border border-white/12 bg-[#1b1b19] hover:border-white/30 transition-colors duration-300"
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    width={480}
                    height={720}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

                  <span className="absolute top-3.5 right-3.5 z-10 rounded-full bg-[#141414]/85 backdrop-blur-md border border-white/25 px-3 py-1 text-[14px] font-medium text-[#f4f4f1] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    LinkedIn
                  </span>

                  <div className="absolute inset-x-4 bottom-4">
                    <p className="text-[20px] font-normal tracking-[-0.02em] text-[#f4f4f1]">
                      {member.name}
                    </p>
                    <p className="text-[14px] text-[#b4b4ae] mt-0.5">
                      {member.role}
                    </p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
