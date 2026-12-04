"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Button } from "@heroui/react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_INFO } from "@/data/site";
import { useLenisScroll } from "./LenisProvider";

export function Navbar() {
  const pathname = usePathname();
  const { scrollTo } = useLenisScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleAnchor = (e: React.MouseEvent, href: string) => {
    if (href.startsWith("/#") && pathname === "/") {
      e.preventDefault();
      setMobileOpen(false);
      scrollTo(href.slice(1), -64);
    } else {
      setMobileOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? "bg-[#141414]/88 backdrop-blur-md border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="noon-container">
        <div className="grid grid-cols-2 lg:grid-cols-12 h-16 md:h-20 items-center">
          <div className="lg:col-span-6 flex items-center">
            <Link
              href="/"
              className="text-lg md:text-[20px] font-normal tracking-[-0.02em] text-[#f4f4f1]"
            >
              Noon.Co
            </Link>
          </div>

          <nav className="hidden lg:col-span-6 lg:flex items-center justify-between lg:pl-10">
            <div className="flex items-center gap-8">
              {NAV_LINKS.map((item) => {
                const active =
                  item.href !== "/#about" && pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleAnchor(e, item.href)}
                    className={`text-[15px] tracking-[0.01em] transition-colors ${
                      active
                        ? "text-[#f4f4f1]"
                        : "text-[#d4d4ce] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <Link
              href="/#contact"
              onClick={(e) => handleAnchor(e, "/#contact")}
              className="inline-flex"
            >
              <Button
                size="sm"
                className="noon-pill-primary h-10 px-6 text-[14px] font-medium"
              >
                Get in Touch
              </Button>
            </Link>
          </nav>

          <div className="lg:hidden flex justify-end">
            <Button
              isIconOnly
              variant="ghost"
              aria-label="Toggle navigation"
              onPress={() => setMobileOpen((prev) => !prev)}
              className="text-[#f4f4f1]"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#141414] px-5 py-6">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchor(e, item.href)}
                className="text-lg text-[#e8e8e4] py-1"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={(e) => handleAnchor(e, "/#contact")}
              className="pt-2"
            >
              <Button
                fullWidth
                className="noon-pill-primary h-11 text-[15px] font-medium"
              >
                Get in Touch
              </Button>
            </Link>
            <p className="text-[14px] text-[#8c8c88] pt-2">{SITE_INFO.email}</p>
          </div>
        </div>
      )}
    </header>
  );
}
