"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    setDone(true);
  };

  if (done) {
    return (
      <p className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-4 py-2.5 text-sm text-glow">
        <Check className="size-4" aria-hidden /> You&apos;re on the list.
      </p>
    );
  }

  return (
    <div className="flex max-w-sm gap-2">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && submit()}
        placeholder="you@company.com"
        aria-label="Email address"
        className="h-11 w-full rounded-full border border-white/8 bg-white/5 px-4 text-sm text-foam placeholder:text-sage/60 focus:border-mint/50 focus:outline-none"
      />
      <button
        onClick={submit}
        aria-label="Subscribe"
        className="flex size-11 shrink-0 items-center justify-center rounded-full bg-jade text-foam transition-colors hover:bg-mint hover:text-ink"
      >
        <ArrowRight className="size-4" aria-hidden />
      </button>
    </div>
  );
}
