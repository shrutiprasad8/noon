"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@heroui/react";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES } from "@/data/site";

const CATEGORIES = [
  "All",
  "B2B SOFTWARE",
  "HEALTHCARE",
  "E-COMMERCE",
  "FINANCE",
];

export function CasesArchiveClient() {
  const [selected, setSelected] = useState("All");

  const filtered =
    selected === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.category === selected);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap gap-2.5">
        {CATEGORIES.map((cat) => (
          <Button
            key={cat}
            size="md"
            onPress={() => setSelected(cat)}
            className={
              selected === cat
                ? "noon-pill-primary h-10 px-5 text-sm font-medium"
                : "noon-pill-outline h-10 px-5 text-sm font-medium"
            }
          >
            {cat}
          </Button>
        ))}
      </div>

      <div className="border-t border-white/12">
        {filtered.map((item) => (
          <Link
            key={item.slug}
            href={`/cases/${item.slug}`}
            className="group grid grid-cols-1 md:grid-cols-12 items-start md:items-center gap-3 md:gap-4 py-8 border-b border-white/12 hover:bg-white/[0.02] transition-colors px-1"
          >
            <div className="md:col-span-5 space-y-1.5">
              <h2 className="text-[20px] md:text-[24px] font-normal tracking-[-0.02em] text-[#f4f4f1] group-hover:translate-x-1.5 transition-transform duration-300">
                {item.title}
              </h2>
              <p className="text-[14px] md:text-[15px] text-[#8c8c88] max-w-md">
                {item.summary}
              </p>
            </div>

            <div className="md:col-span-2 text-[14px] md:text-[15px] text-[#a3a39e]">
              {item.client}
            </div>

            <div className="md:col-span-2 font-mono text-[14px] tracking-[0.04em] text-[#8c8c88]">
              {item.category}
            </div>

            <div className="md:col-span-1 text-[14px] md:text-[15px] text-[#8c8c88]">
              {item.year}
            </div>

            <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-3 text-[14px] md:text-[15px]">
              <span className="font-mono text-[#c85a32]">{item.metric}</span>
              <ArrowUpRight
                size={18}
                className="text-[#8c8c88] group-hover:text-[#f4f4f1] transition-colors"
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
