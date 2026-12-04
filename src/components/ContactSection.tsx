"use client";

import { useState } from "react";
import { Button, Input, Label, TextArea, TextField } from "@heroui/react";
import { CheckCircle2 } from "lucide-react";
import { SITE_INFO } from "@/data/site";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="noon-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Left info */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-12">
            <h2 className="text-5xl sm:text-6xl lg:text-[80px] xl:text-[82px] leading-[1.01] tracking-[-0.04em] font-normal">
              <span className="text-[#f4f4f1] block">Ready to Begin?</span>
              <span className="text-[#7c7c78] block">Tell Us About</span>
              <span className="text-[#7c7c78] block">Your Project</span>
            </h2>

            <div className="space-y-6">
              <div className="space-y-2">
                <a
                  href={`tel:${SITE_INFO.phone.replace(/[^+\d]/g, "")}`}
                  className="block text-[18px] md:text-[20px] text-[#c85a32] underline decoration-[#c85a32]/60 underline-offset-4 hover:decoration-[#c85a32]"
                >
                  {SITE_INFO.phone}
                </a>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="block text-[18px] md:text-[20px] text-[#c85a32] underline decoration-[#c85a32]/60 underline-offset-4 hover:decoration-[#c85a32]"
                >
                  {SITE_INFO.email}
                </a>
              </div>

              <div className="flex items-center gap-3 text-[14px] text-[#8c8c88]">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="h-9 w-9 rounded-full border border-white/15 flex items-center justify-center hover:border-white/40 hover:text-[#f4f4f1] transition-colors"
                  aria-label="LinkedIn"
                >
                  in
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  className="h-9 w-9 rounded-full border border-white/15 flex items-center justify-center hover:border-white/40 hover:text-[#f4f4f1] transition-colors"
                  aria-label="X"
                >
                  𝕏
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="h-9 w-9 rounded-full border border-white/15 flex items-center justify-center hover:border-white/40 hover:text-[#f4f4f1] transition-colors"
                  aria-label="Instagram"
                >
                  ig
                </a>
              </div>

              <p className="text-[14px] md:text-[15px] text-[#8c8c88]">
                {SITE_INFO.address}
              </p>
            </div>
          </div>

          {/* Right HeroUI boxed hairline inquiry form */}
          <div className="lg:col-span-6 lg:pl-8">
            {submitted ? (
              <div className="rounded-2xl border border-white/15 bg-[#1b1b19] p-8 md:p-10 space-y-4">
                <div className="h-11 w-11 rounded-full bg-[#444239] flex items-center justify-center text-[#f4f4f1]">
                  <CheckCircle2 size={22} />
                </div>
                <h3 className="text-2xl font-normal text-[#f4f4f1]">
                  Message received, {name}.
                </h3>
                <p className="text-[15px] md:text-[16px] leading-relaxed text-[#9b9b96]">
                  This is a static frontend build—no backend request was sent,
                  and in production a senior partner replies to{" "}
                  <span className="text-[#f4f4f1]">{email}</span> within one
                  business day.
                </p>
                <Button
                  onPress={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setPhone("");
                    setMessage("");
                  }}
                  className="noon-pill-outline h-10 px-6 text-[14px] font-medium"
                >
                  Send another note
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <TextField isRequired value={name} onChange={setName}>
                  <Label className="text-[14px] text-[#c4c4be] block mb-2">
                    Name*
                  </Label>
                  <Input
                    placeholder="Your name"
                    className="w-full bg-transparent border border-white/20 rounded-sm px-4 py-3.5 text-[15px] md:text-[16px] text-[#f4f4f1] placeholder:text-[#666661] focus:outline-none focus:border-[#c85a32] transition-colors"
                  />
                </TextField>

                <TextField
                  isRequired
                  type="email"
                  value={email}
                  onChange={setEmail}
                >
                  <Label className="text-[14px] text-[#c4c4be] block mb-2">
                    Email*
                  </Label>
                  <Input
                    placeholder="Your email"
                    className="w-full bg-transparent border border-white/20 rounded-sm px-4 py-3.5 text-[15px] md:text-[16px] text-[#f4f4f1] placeholder:text-[#666661] focus:outline-none focus:border-[#c85a32] transition-colors"
                  />
                </TextField>

                <TextField value={phone} onChange={setPhone}>
                  <Label className="text-[14px] text-[#c4c4be] block mb-2">
                    Phone Number
                  </Label>
                  <Input
                    placeholder="Your phone number"
                    className="w-full bg-transparent border border-white/20 rounded-sm px-4 py-3.5 text-[15px] md:text-[16px] text-[#f4f4f1] placeholder:text-[#666661] focus:outline-none focus:border-[#c85a32] transition-colors"
                  />
                </TextField>

                <TextField isRequired value={message} onChange={setMessage}>
                  <Label className="text-[14px] text-[#c4c4be] block mb-2">
                    Message*
                  </Label>
                  <TextArea
                    rows={4}
                    placeholder="Which program are you interested in?"
                    className="w-full bg-transparent border border-white/20 rounded-sm px-4 py-3.5 text-[15px] md:text-[16px] text-[#f4f4f1] placeholder:text-[#666661] focus:outline-none focus:border-[#c85a32] transition-colors resize-none"
                  />
                </TextField>

                <div className="pt-2">
                  <Button
                    type="submit"
                    fullWidth
                    className="noon-pill-primary h-12 text-[15px] font-medium"
                  >
                    Start today
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
