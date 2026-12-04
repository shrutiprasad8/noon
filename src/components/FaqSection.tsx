"use client";

import { Accordion } from "@heroui/react";
import { Plus } from "lucide-react";
import { FAQS } from "@/data/site";

export function FaqSection() {
  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="noon-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-4">
            <h2 className="text-5xl sm:text-6xl lg:text-[80px] xl:text-[82px] leading-[1.01] tracking-[-0.04em] font-normal">
              <span className="text-[#f4f4f1]">FAQ. </span>
              <span className="text-[#7c7c78]">Straight</span>
              <span className="text-[#7c7c78] block">Answers</span>
            </h2>
            <p className="text-[15px] md:text-[17px] leading-[1.6] text-[#9b9b96] max-w-sm">
              No jargon, no fluff — just clear answers to the questions teams
              ask us most.
            </p>
          </div>

          <div className="lg:col-span-6 lg:pl-8">
            <Accordion
              defaultExpandedKeys={["faq-1"]}
              allowsMultipleExpanded={false}
              className="w-full border border-white/20 divide-y divide-white/20 rounded-none bg-transparent"
            >
              {FAQS.map((faq) => (
                <Accordion.Item
                  key={faq.id}
                  id={faq.id}
                  className="bg-transparent px-5 md:px-6 py-0.5 rounded-none"
                >
                  <Accordion.Heading className="w-full">
                    <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 py-5 text-left text-[17px] md:text-[19px] font-normal text-[#f4f4f1] hover:text-white transition-colors cursor-pointer focus:outline-none">
                      <span>{faq.question}</span>
                      <Accordion.Indicator className="shrink-0 h-6 w-6 rounded-full flex items-center justify-center text-[#f4f4f1] transition-all duration-300 group-data-[expanded=true]:bg-[#c85a32] group-data-[expanded=true]:text-[#141414] group-data-[expanded=true]:rotate-45">
                        <Plus size={15} />
                      </Accordion.Indicator>
                    </Accordion.Trigger>
                  </Accordion.Heading>
                  <Accordion.Panel className="overflow-hidden">
                    <Accordion.Body className="pb-5 pt-0 text-[15px] md:text-[16px] leading-[1.65] text-[#a3a39e] max-w-lg">
                      {faq.answer}
                    </Accordion.Body>
                  </Accordion.Panel>
                </Accordion.Item>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
