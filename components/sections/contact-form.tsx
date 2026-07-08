"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { Input, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/data";

/**
 * Wired for Web3Forms — replace WEB3FORMS_ACCESS_KEY with a real key from
 * https://web3forms.com (free) and submissions will arrive in your inbox.
 */
const WEB3FORMS_ACCESS_KEY = "YOUR-WEB3FORMS-ACCESS-KEY";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  });

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const valid =
    form.name.trim().length > 1 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) &&
    form.message.trim().length > 5;

  const submit = async () => {
    if (!valid || status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New project enquiry from ${form.name}`,
          from_name: "Raze IT Solutions Website",
          ...form,
        }),
      });
      const data = await res.json();
      setStatus(data.success ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="glass flex flex-col items-center rounded-3xl p-12 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-mint/15 text-mint">
          <Check className="size-6" aria-hidden />
        </span>
        <h3 className="mt-5 font-display text-2xl font-semibold text-foam">Message received.</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-sage">
          Thanks — we&apos;ll reply within one business day with an honest read on scope,
          timeline and budget.
        </p>
      </div>
    );
  }

  return (
    <div className="glass rounded-3xl p-7 sm:p-9">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-sage">
            Name *
          </label>
          <Input id="name" value={form.name} onChange={update("name")} placeholder="Your name" autoComplete="name" />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-sage">
            Email *
          </label>
          <Input id="email" type="email" value={form.email} onChange={update("email")} placeholder="you@company.com" autoComplete="email" />
        </div>
        <div>
          <label htmlFor="company" className="mb-1.5 block text-xs font-medium text-sage">
            Company
          </label>
          <Input id="company" value={form.company} onChange={update("company")} placeholder="Company name" autoComplete="organization" />
        </div>
        <div>
          <label htmlFor="budget" className="mb-1.5 block text-xs font-medium text-sage">
            Budget range
          </label>
          <select
            id="budget"
            value={form.budget}
            onChange={update("budget")}
            className="h-12 w-full cursor-pointer rounded-xl border border-white/8 bg-white/5 px-4 text-sm text-foam focus:border-mint/50 focus:outline-none [&>option]:bg-pine"
          >
            <option value="">Select a range</option>
            <option>Under $1,000</option>
            <option>$1,000 – $3,000</option>
            <option>$3,000 – $8,000</option>
            <option>$8,000 – $20,000</option>
            <option>$20,000+</option>
            <option>Monthly retainer</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="service" className="mb-1.5 block text-xs font-medium text-sage">
            What do you need?
          </label>
          <select
            id="service"
            value={form.service}
            onChange={update("service")}
            className="h-12 w-full cursor-pointer rounded-xl border border-white/8 bg-white/5 px-4 text-sm text-foam focus:border-mint/50 focus:outline-none [&>option]:bg-pine"
          >
            <option value="">Select a service</option>
            {services.map((s) => (
              <option key={s.slug}>{s.title}</option>
            ))}
            <option>Something else / not sure yet</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-sage">
            Tell us about the project *
          </label>
          <Textarea
            id="message"
            value={form.message}
            onChange={update("message")}
            placeholder="What are you building, what does success look like, and when do you need it?"
          />
        </div>
      </div>

      {status === "error" && (
        <p className="mt-4 text-sm text-red-300" role="alert">
          Something went wrong sending your message — please try again, or email us directly.
        </p>
      )}

      <Button size="lg" className="mt-6 w-full sm:w-auto" onClick={submit} disabled={!valid || status === "sending"}>
        {status === "sending" ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden />
            Sending…
          </>
        ) : (
          <>
            Send message
            <ArrowUpRight className="size-4" aria-hidden />
          </>
        )}
      </Button>
      <p className="mt-4 text-xs text-sage/70">
        We reply within one business day. Your details never leave our inbox.
      </p>
    </div>
  );
}
