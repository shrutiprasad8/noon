"use client";

import { useEffect, useRef, useState } from "react";
import { CLIENT_LOGOS } from "@/data/site";
import { ClientLogoMark } from "./ClientLogoMark";

export function ClientLogoStrip() {
  const marqueeRef = useRef<HTMLUListElement | null>(null);
  const [cloneCount, setCloneCount] = useState<number>(CLIENT_LOGOS.length);

  useEffect(() => {
    const root = document.documentElement;
    const marqueeContent = marqueeRef.current;
    if (!marqueeContent) return;

    const updateMarqueeVars = () => {
      const raw = getComputedStyle(root)
        .getPropertyValue("--marquee-elements-displayed")
        .trim();
      const displayed = parseInt(raw, 10);
      const validDisplayed =
        Number.isFinite(displayed) && displayed > 0 ? displayed : 5;

      root.style.setProperty(
        "--marquee-elements",
        String(CLIENT_LOGOS.length)
      );
      setCloneCount(Math.min(validDisplayed, CLIENT_LOGOS.length));
    };

    updateMarqueeVars();
    window.addEventListener("resize", updateMarqueeVars);
    return () => window.removeEventListener("resize", updateMarqueeVars);
  }, []);

  const marqueeItems = [
    ...CLIENT_LOGOS.map((logo) => ({ ...logo, key: `orig-${logo.name}` })),
    ...CLIENT_LOGOS.slice(0, cloneCount).map((logo, idx) => ({
      ...logo,
      key: `clone-${idx}-${logo.name}`,
    })),
  ];

  return (
    <section
      className="py-8 md:py-10 border-b border-white/10"
      aria-label="Client partners"
    >
      <div className="noon-container">
        <div className="marquee">
          <ul ref={marqueeRef} className="marquee-content">
            {marqueeItems.map((logo) => (
              <li key={logo.key}>
                <div className="flex items-center justify-center text-[#d4d4ce] hover:text-white transition-colors duration-300 px-5">
                  <ClientLogoMark
                    shape={logo.shape}
                    className="h-9 md:h-11 w-auto"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
