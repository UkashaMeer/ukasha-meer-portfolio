"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Button } from "@/components/ui/button";

const SERVICE_ID = "service_7jl8ec6";
const TEMPLATE_ID = "template_5vuxnhn";
const PUBLIC_KEY = "Zei87Y7AbEWFND8Jt";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !message) {
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        { name, email, message },
        { publicKey: PUBLIC_KEY }
      );
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto flex flex-col gap-3 text-left">
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium">Full name</span>
        <input
          type="text"
          name="name"
          required
          placeholder="Enter full name"
          className="h-10 rounded-xl border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium">Email</span>
        <input
          type="email"
          name="email"
          required
          placeholder="Enter email"
          className="h-10 rounded-xl border border-border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium">Message</span>
        <textarea
          name="message"
          required
          rows={4}
          placeholder="Enter your ideas here"
          className="rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring resize-y min-h-24"
        />
      </label>
      <Button type="submit" disabled={status === "sending"} className="rounded-xl">
        {status === "sending" ? "Sending..." : "Send me"}
      </Button>
      {status === "sent" && (
        <p className="text-sm text-center text-muted-foreground">
          Email has been sent. I&apos;ll get back to you soon.
        </p>
      )}
      {status === "error" && (
        <p className="text-sm text-center text-destructive">
          Something went wrong. Please try again or reach me on LinkedIn.
        </p>
      )}
    </form>
  );
}
