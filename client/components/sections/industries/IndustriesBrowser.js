"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import { industries } from "@/lib/industries";

function ProjectCard({ project }) {
  const href = project.behance;
  const Wrapper = href ? "a" : "div";
  const props = href
    ? { href, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Wrapper {...props} className={`group block ${href ? "cursor-pointer" : ""}`}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-20px" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden border border-neutral-200 bg-neutral-100">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-neutral-400">
              Visuals coming soon
            </div>
          )}
        </div>
        <p className="mt-4 text-xs font-medium uppercase tracking-wider text-neutral-500">
          {project.client}
        </p>
        <h3 className="mt-1 font-serif text-2xl italic leading-tight text-neutral-900 transition-colors group-hover:text-primary">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-600">
          {project.summary}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {project.services.slice(0, 3).map((s) => (
            <span
              key={s}
              className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-sm font-medium text-neutral-600"
            >
              {s}
            </span>
          ))}
          <span className="text-sm font-medium text-primary">
            {href ? "View on Behance ↗" : "Case study coming soon"}
          </span>
        </div>
      </motion.div>
    </Wrapper>
  );
}

export default function IndustriesBrowser() {
  const [active, setActive] = useState("all");
  const visible =
    active === "all" ? industries : industries.filter((i) => i.slug === active);

  const tabs = [{ slug: "all", name: "All industries" }, ...industries];

  return (
    <div className="bg-white pb-16 pt-8 lg:pb-24">
      <Container>
        <div
          role="tablist"
          aria-label="Filter by industry"
          className="flex flex-wrap gap-2"
        >
          {tabs.map((t) => (
            <button
              key={t.slug}
              role="tab"
              aria-selected={active === t.slug}
              onClick={() => setActive(t.slug)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                active === t.slug
                  ? "border-neutral-900 bg-neutral-900 text-white"
                  : "border-neutral-300 text-neutral-700 hover:border-neutral-900"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-16 lg:gap-24">
          {visible.map((industry) => (
            <section key={industry.slug} id={industry.slug} aria-labelledby={`h-${industry.slug}`}>
              <div className="flex flex-col gap-2 border-b border-neutral-200 pb-5 md:flex-row md:items-end md:justify-between">
                <h2
                  id={`h-${industry.slug}`}
                  className="font-serif text-3xl italic text-neutral-900 md:text-5xl"
                >
                  {industry.name}
                </h2>
                <p className="max-w-xl text-sm text-neutral-600 md:text-base">
                  {industry.blurb}
                </p>
              </div>
              <div className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
                {industry.projects.map((p) => (
                  <ProjectCard key={p.client} project={p} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </div>
  );
}
