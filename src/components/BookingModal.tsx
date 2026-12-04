"use client";

import { useState } from "react";
import { Button, Input, Label, Modal, TextArea, TextField } from "@heroui/react";
import { CheckCircle2, Clock, Sparkles, X } from "lucide-react";

interface BookingModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  mode?: "booking" | "overview";
}

export function BookingModal({
  isOpen,
  onOpenChange,
  mode = "booking",
}: BookingModalProps) {
  const [selectedSlot, setSelectedSlot] = useState("Tue · 10:00 AM PST");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const slots = [
    "Tue · 10:00 AM PST",
    "Wed · 1:30 PM PST",
    "Thu · 9:00 AM PST",
    "Fri · 11:00 AM PST",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setTopic("");
    onOpenChange(false);
  };

  return (
    <Modal.Backdrop
      isOpen={isOpen}
      onOpenChange={(open) => {
        if (!open) setSubmitted(false);
        onOpenChange(open);
      }}
      className="bg-black/75 backdrop-blur-sm"
    >
      <Modal.Container placement="center" size="lg">
        <Modal.Dialog className="bg-[#1b1b19] border border-white/15 text-[#f4f4f1] rounded-2xl p-6 md:p-8 shadow-2xl">
          <Modal.Header className="flex items-start justify-between gap-4 p-0 mb-5">
            <div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#c85a32] mb-1.5">
                {mode === "overview" ? "How Noon Works" : "Free 30-Min Intro Call"}
              </p>
              <Modal.Heading className="text-2xl font-normal tracking-[-0.02em] text-[#f4f4f1]">
                {mode === "overview"
                  ? "Practical consulting without the bloat"
                  : "Pick a time with a senior partner"}
              </Modal.Heading>
            </div>
            <Modal.CloseTrigger
              aria-label="Close modal"
              className="text-[#8c8c88] hover:text-white p-1.5 rounded-full border border-white/10"
            >
              <X size={16} />
            </Modal.CloseTrigger>
          </Modal.Header>

          <Modal.Body className="p-0">
            {mode === "overview" ? (
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    {
                      step: "01",
                      title: "Diagnose fast",
                      text: "48-hour audit of bottlenecks, burn, and GTM velocity.",
                    },
                    {
                      step: "02",
                      title: "Decide cleanly",
                      text: "One-page quarterly roadmap with clear owners.",
                    },
                    {
                      step: "03",
                      title: "Ship together",
                      text: "Weekly partner sparring until metrics move.",
                    },
                  ].map((item) => (
                    <div
                      key={item.step}
                      className="rounded-xl border border-white/12 bg-[#141414] p-4"
                    >
                      <span className="font-mono text-xs text-[#c85a32]">
                        {item.step}
                      </span>
                      <h4 className="text-sm font-medium text-[#f4f4f1] mt-2">
                        {item.title}
                      </h4>
                      <p className="text-xs text-[#8c8c88] mt-1 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                  <span className="text-xs text-[#8c8c88] flex items-center gap-2">
                    <Sparkles size={14} className="text-[#c85a32]" />
                    Direct senior partner access from day one
                  </span>
                  <Button
                    onPress={handleResetAndClose}
                    className="noon-pill-primary h-9 px-5 text-xs font-medium"
                  >
                    Got it
                  </Button>
                </div>
              </div>
            ) : submitted ? (
              <div className="py-6 text-center space-y-4">
                <div className="mx-auto w-12 h-12 rounded-full bg-[#444239] flex items-center justify-center text-[#f4f4f1]">
                  <CheckCircle2 size={24} />
                </div>
                <h3 className="text-xl font-normal text-[#f4f4f1]">
                  Request received for {selectedSlot}
                </h3>
                <p className="text-sm text-[#8c8c88] max-w-md mx-auto">
                  Thanks, {name}. In a live deployment this connects directly to
                  our partner calendar; we&apos;ve captured your preference for{" "}
                  <span className="text-[#f4f4f1]">{email}</span>.
                </p>
                <Button
                  onPress={handleResetAndClose}
                  className="noon-pill-primary h-10 px-6 text-sm font-medium"
                >
                  Done
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <p className="text-xs text-[#8c8c88] mb-2 flex items-center gap-1.5">
                    <Clock size={13} /> Preferred 30-minute window
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {slots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`text-left text-xs px-3 py-2.5 rounded-xl border transition-colors ${
                          selectedSlot === slot
                            ? "border-[#c85a32] bg-[#c85a32]/15 text-[#f4f4f1]"
                            : "border-white/12 bg-[#141414] text-[#9b9b96] hover:border-white/30"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <TextField isRequired value={name} onChange={setName}>
                    <Label className="text-xs text-[#a3a39e]">Your Name</Label>
                    <Input
                      placeholder="Alex Rivera"
                      className="mt-1 bg-[#141414] border border-white/15 rounded-xl px-3 py-2 text-sm text-[#f4f4f1]"
                    />
                  </TextField>
                  <TextField
                    isRequired
                    type="email"
                    value={email}
                    onChange={setEmail}
                  >
                    <Label className="text-xs text-[#a3a39e]">Work Email</Label>
                    <Input
                      placeholder="alex@company.com"
                      className="mt-1 bg-[#141414] border border-white/15 rounded-xl px-3 py-2 text-sm text-[#f4f4f1]"
                    />
                  </TextField>
                </div>

                <TextField value={topic} onChange={setTopic}>
                  <Label className="text-xs text-[#a3a39e]">
                    What are you navigating right now?
                  </Label>
                  <TextArea
                    rows={2}
                    placeholder="Pricing overhaul, Series A prep, ops cadence..."
                    className="mt-1 bg-[#141414] border border-white/15 rounded-xl px-3 py-2 text-sm text-[#f4f4f1]"
                  />
                </TextField>

                <div className="flex justify-end gap-3 pt-2">
                  <Button
                    type="button"
                    variant="ghost"
                    onPress={handleResetAndClose}
                    className="text-xs text-[#8c8c88]"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="noon-pill-primary h-10 px-6 text-sm font-medium"
                  >
                    Confirm 30-min Call
                  </Button>
                </div>
              </form>
            )}
          </Modal.Body>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  );
}
