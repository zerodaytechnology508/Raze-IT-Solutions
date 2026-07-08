"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { posts } from "@/lib/data";

const categories = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];

export function BlogList() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory = category === "All" || post.category === category;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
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
            placeholder="Search articles…"
            aria-label="Search articles"
            className="h-12 w-full rounded-full border border-white/8 bg-white/5 pl-11 pr-4 text-sm text-foam placeholder:text-sage/60 focus:border-mint/50 focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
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
          Nothing matches that search — try a different term or category.
        </p>
      ) : (
        <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((post) => (
              <motion.div
                key={post.slug}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="glass card-hover group flex h-full flex-col rounded-3xl p-7"
                >
                  <div className="flex items-center gap-3">
                    <Badge>{post.category}</Badge>
                    <span className="text-xs text-sage/70">{post.readTime} read</span>
                  </div>
                  <h2 className="mt-4 flex-1 font-display text-xl font-semibold leading-snug text-foam transition-colors group-hover:text-glow">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-sage">{post.excerpt}</p>
                  <div className="mt-5 flex items-center justify-between">
                    <time className="text-xs text-sage/70" dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                    <span className="inline-flex items-center gap-1.5 text-sm text-mint">
                      Read
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
