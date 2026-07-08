"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/lib/data";

const categories = ["All", ...Array.from(new Set(faqs.map((f) => f.category)))];

export function FaqList() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqs.filter((faq) => {
      const matchesCategory = category === "All" || faq.category === category;
      const matchesQuery =
        !q || faq.q.toLowerCase().includes(q) || faq.a.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div>
      <div className="mb-10 flex flex-col items-center gap-5">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-sage/60" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions…"
            aria-label="Search questions"
            className="h-12 w-full rounded-full border border-white/8 bg-white/5 pl-11 pr-4 text-sm text-foam placeholder:text-sage/60 focus:border-mint/50 focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter questions by category">
          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={category === cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "cursor-pointer rounded-full px-4 py-1.5 text-sm transition-all duration-300",
                category === cat
                  ? "bg-jade text-foam shadow-[0_0_20px_-6px_rgba(27,156,104,0.8)]"
                  : "glass text-sage hover:text-foam"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-sage">
          No questions match that search — but we&apos;ll happily answer it directly on the contact page.
        </p>
      ) : (
        <Accordion type="single" collapsible>
          {filtered.map((faq) => (
            <AccordionItem key={faq.q} value={faq.q}>
              <AccordionTrigger>{faq.q}</AccordionTrigger>
              <AccordionContent>{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}
    </div>
  );
}
