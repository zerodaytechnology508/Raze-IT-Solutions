"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { TiltCard } from "@/components/motion/tilt-card";
import { projects, type Project } from "@/lib/data";

const categories = ["All", "WordPress", "E-Commerce", "Web App", "Marketing", "Branding"] as const;

function ProjectCard({ project }: { project: Project }) {
  return (
    <TiltCard intensity={4} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/8 bg-white/5 card-hover">
        <div className={`relative flex aspect-[16/10] items-end bg-gradient-to-br ${project.gradient} p-7`}>
          <div aria-hidden className="grid-bg absolute inset-0 opacity-60" />
          <div className="relative">
            <div className="flex items-center gap-2">
              <Badge>{project.category}</Badge>
              <Badge>{project.year}</Badge>
            </div>
            <h2 className="mt-3 font-display text-2xl font-semibold text-foam">{project.title}</h2>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-7">
          <p className="text-sm leading-relaxed text-sage">{project.summary}</p>
          <div className="mt-5 space-y-4 border-t border-white/8 pt-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-mint">The challenge</p>
              <p className="mt-1.5 text-sm leading-relaxed text-foam/80">{project.challenge}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-mint">The result</p>
              <p className="mt-1.5 text-sm leading-relaxed text-foam/80">{project.result}</p>
            </div>
          </div>
          <div className="mt-5 flex items-center justify-between gap-4 rounded-2xl border border-white/8 bg-ink/40 p-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-sage/70">
                {project.before.label} · before
              </p>
              <p className="font-display text-xl font-semibold text-sage line-through decoration-jade/60">
                {project.before.value}
              </p>
            </div>
            <ArrowRight className="size-4 shrink-0 text-mint" aria-hidden />
            <div className="text-right">
              <p className="font-mono text-[10px] uppercase tracking-widest text-sage/70">
                {project.after.label} · after
              </p>
              <p className="font-display text-xl font-semibold text-glow">{project.after.value}</p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
        </div>
      </article>
    </TiltCard>
  );
}

export function PortfolioGrid() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter projects by category">
        {categories.map((cat) => (
          <button
            key={cat}
            role="tab"
            aria-selected={active === cat}
            onClick={() => setActive(cat)}
            className={cn(
              "cursor-pointer rounded-full px-5 py-2 text-sm transition-all duration-300",
              active === cat
                ? "bg-jade text-foam shadow-[0_0_24px_-6px_rgba(27,156,104,0.8)]"
                : "glass text-sage hover:text-foam"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
