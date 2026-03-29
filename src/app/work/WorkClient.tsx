"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { WORK_HERO, FILTER_OPTIONS, FEATURED_PROJECT, PROJECTS, TESTIMONIALS } from "@/features/work/WorkData";
import { Container } from "@/components/layout/Container";
import { HeroCard, DecoFrame } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Divider } from "@/components/ui/Divider";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatCard } from "@/components/ui/StatCard";
import { GoldGradientText, SignatureLine } from "@/components/typography/Typography";
import { fadeInUp, staggerContainer, staggerItem, VIEWPORT_OPTS } from "@/lib/animations";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/project";

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="project-card">
      <div className="w-full h-48 flex items-center justify-center" style={{ background: "linear-gradient(135deg, var(--border-secondary), var(--border-primary))", position: "relative", overflow: "hidden" }}>
        <span className="text-5xl opacity-50 text-[var(--bg-card)]">{project.emoji}</span>
        <span className="absolute bottom-2 right-4 text-[var(--bg-card)] opacity-20 text-lg">✦ ✦ ✦</span>
      </div>
      <div className="p-6 flex-1">
        <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2 tracking-wide">{project.title}</h3>
        <p className="text-[var(--text-primary)] opacity-80 text-sm leading-relaxed mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-1">
          {project.tags.map((tag) => (
            <span key={tag} className="project-tag">{tag}</span>
          ))}
        </div>
      </div>
      <div className="border-t-2 border-[var(--border-secondary)] px-6 py-4 flex justify-between items-center">
        <span className="text-xs text-[var(--text-secondary)]">{project.year}</span>
        <a href={project.liveUrl ?? "#"} className="text-[var(--text-secondary)] font-bold tracking-wider text-sm hover:text-[var(--border-primary)] transition-colors hover:translate-x-1 inline-block">
          VIEW ✦
        </a>
      </div>
    </div>
  );
}

export function WorkPageClient() {
  const [activeFilter, setActiveFilter] = useState("ALL");

  const filtered = activeFilter === "ALL"
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <Container className="py-8">
      {/* Hero */}
      <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
        <HeroCard className="p-8 md:p-14 mb-8">
          <div className="flex flex-col items-center text-center">
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              {WORK_HERO.badges.map((b) => <Badge key={b}>{b}</Badge>)}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-[var(--text-primary)] leading-tight mb-6">
              <span className="block text-xl tracking-[6px] md:tracking-[8px] mb-4">{WORK_HERO.eyebrow}</span>
              <GoldGradientText className="text-5xl md:text-7xl">{WORK_HERO.name}</GoldGradientText>
              <span className="block text-2xl md:text-3xl mt-4 font-light tracking-wider">{WORK_HERO.subtitle}</span>
            </h1>
            <DecoFrame className="max-w-3xl mx-auto p-6 md:p-8">
              <p className="text-base md:text-lg text-[var(--text-primary)] leading-relaxed">{WORK_HERO.description}</p>
            </DecoFrame>
            <div className="grid grid-cols-3 gap-4 md:gap-6 mt-10 w-full max-w-2xl">
              {WORK_HERO.stats.map((s) => <StatCard key={s.label} value={s.value} label={s.label} />)}
            </div>
          </div>
        </HeroCard>
      </motion.div>

      <Divider />

      {/* Filter */}
      <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="flex flex-wrap justify-center gap-3 mb-12">
        {FILTER_OPTIONS.map((opt) => (
          <button
            key={opt}
            onClick={() => setActiveFilter(opt)}
            className={cn("filter-button", activeFilter === opt && "active")}
          >
            {opt}
          </button>
        ))}
      </motion.div>

      {/* Featured Project */}
      <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={VIEWPORT_OPTS} className="mb-12">
        <div className="project-card">
          <div className="w-full h-52 flex items-center justify-center" style={{ background: "linear-gradient(135deg, var(--border-secondary), var(--border-primary))", position: "relative", overflow: "hidden" }}>
            <span className="text-7xl opacity-50 text-[var(--bg-card)]">{FEATURED_PROJECT.emoji}</span>
            <span className="absolute bottom-2 right-4 text-[var(--bg-card)] opacity-20 text-lg">✦ ✦ ✦</span>
          </div>
          <div className="p-6 md:p-8">
            <div className="flex flex-wrap gap-3 mb-3">
              <Badge>FEATURED</Badge>
              <Badge>{FEATURED_PROJECT.year}</Badge>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-3 tracking-wide">{FEATURED_PROJECT.title}</h2>
            <p className="text-[var(--text-primary)] opacity-80 mb-4 leading-relaxed">{FEATURED_PROJECT.description}</p>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {FEATURED_PROJECT.tags.map((tag) => (
                <span key={tag} className="project-tag">{tag}</span>
              ))}
            </div>
          </div>
          <div className="border-t-2 border-[var(--border-secondary)] px-6 md:px-8 py-5 flex justify-between items-center">
            <span className="text-sm text-[var(--text-secondary)]">{FEATURED_PROJECT.year}</span>
            <div className="flex gap-6">
              <a href={FEATURED_PROJECT.liveUrl} className="text-[var(--text-secondary)] font-bold tracking-wider hover:text-[var(--border-primary)] transition-colors hover:translate-x-1 inline-flex items-center gap-2">LIVE DEMO ✦</a>
              <a href={FEATURED_PROJECT.githubUrl} className="text-[var(--text-secondary)] font-bold tracking-wider hover:text-[var(--border-primary)] transition-colors hover:translate-x-1 inline-flex items-center gap-2">GITHUB ◈</a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Project Grid */}
      <motion.div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT_OPTS}>
        {filtered.map((project) => (
          <motion.div key={project.id} variants={staggerItem}>
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </motion.div>

      <Divider />

      {/* Testimonials */}
      <motion.section className="mb-12" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT_OPTS}>
        <motion.div variants={staggerItem} className="mb-10">
          <SectionHeader eyebrow="CLIENT WORDS" title="TESTIMONIALS" />
        </motion.div>
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {TESTIMONIALS.map((t) => (
            <motion.div key={t.id} variants={staggerItem}>
              <div className="art-deco-card p-8">
                <div className="flex items-start gap-4 mb-4 pt-2">
                  <div className="deco-icon w-14 h-14 flex-shrink-0"><span className="text-2xl">{t.emoji}</span></div>
                  <div>
                    <div className="font-bold text-[var(--text-primary)] tracking-wide">{t.name}</div>
                    <div className="text-sm text-[var(--text-secondary)] mt-0.5">{t.role}</div>
                  </div>
                </div>
                <div className="featured-quote">
                  <p className="text-[var(--text-primary)] opacity-90 leading-relaxed relative z-10 pt-4">{t.quote}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </Container>
  );
}
