"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { BookingModal } from "./BookingModal";

export function BookCallButton({
  label = "Book a Free Call",
  size = "default",
}: {
  label?: string;
  size?: "default" | "lg";
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        onPress={() => setOpen(true)}
        className={`noon-pill-primary font-medium ${
          size === "lg" ? "h-12 px-7 text-base" : "h-10 px-6 text-sm"
        }`}
      >
        {label}
      </Button>
      <BookingModal isOpen={open} onOpenChange={setOpen} mode="booking" />
    </>
  );
}
