"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { JOURNAL_HERO, JOURNAL_CATEGORIES, FEATURED_POST, BLOG_POSTS, QUOTE } from "@/features/journal/JournalData";
import { Container } from "@/components/layout/Container";
import { HeroCard, DecoFrame } from "@/components/ui/Card";
import { Badge, Pill } from "@/components/ui/Badge";
import { Divider } from "@/components/ui/Divider";
import { StatCard } from "@/components/ui/StatCard";
import { GoldGradientText } from "@/components/typography/Typography";
import { fadeInUp, staggerContainer, staggerItem, VIEWPORT_OPTS } from "@/lib/animations";
import { cn } from "@/lib/utils";
import type { BlogPost } from "@/types/journal";
import Link from "next/link";

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <div className="blog-card flex flex-col h-full rounded-md overflow-hidden relative">
      <Link href={`/journal/${post.slug}`} className="absolute inset-0 z-10" aria-label={`Read ${post.title}`} />
      <div className="blog-image w-full h-44 flex items-center justify-center bg-[var(--bg-primary)] border-b border-[var(--border-secondary)]">
        <span className="text-5xl opacity-50">{post.emoji}</span>
      </div>
      <div className="blog-content p-6 flex flex-col flex-1">
        <div className="flex items-center gap-3 mb-3">
          <Pill active className="text-xs py-1 z-20 relative pointer-events-none">{post.category}</Pill>
          <span className="text-sm text-[var(--text-secondary)]">{post.date}</span>
        </div>
        <h3 className="text-lg font-bold text-[var(--text-primary)] mb-3 leading-snug hover:text-[var(--border-primary)] transition-colors relative z-20 pointer-events-none">{post.title}</h3>
        <p className="text-[var(--text-primary)] opacity-80 text-sm leading-relaxed mb-4 flex-1">{post.excerpt}</p>
        <div className="flex flex-wrap gap-1 mt-2 z-20 relative pointer-events-none">
          {post.tags.map((tag) => (
            <span key={tag} className="blog-tag">{tag}</span>
          ))}
        </div>
      </div>
      <div className="blog-footer px-6 py-4 border-t border-[var(--border-secondary)] flex justify-between items-center bg-[var(--bg-card)]">
        <span className="text-xs text-[var(--text-secondary)]">{post.readTime}</span>
        <span className="text-[var(--text-secondary)] font-bold tracking-wider text-sm hover:text-[var(--border-primary)] transition-colors hover:translate-x-1 inline-block">READ ✦</span>
      </div>
    </div>
  );
}

export function JournalPageClient() {
  const [activeCategory, setActiveCategory] = useState("ALL");

  const filtered = activeCategory === "ALL"
    ? BLOG_POSTS
    : BLOG_POSTS.filter((p) => p.category === activeCategory);

  return (
    <Container className="py-8">
      {/* Hero */}
      <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
        <HeroCard className="p-8 md:p-14 mb-8">
          <div className="flex flex-col items-center text-center">
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              {JOURNAL_HERO.badges.map((b) => <Badge key={b}>{b}</Badge>)}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-[var(--text-primary)] leading-tight mb-6">
              <span className="block text-xl tracking-[6px] md:tracking-[8px] mb-4">{JOURNAL_HERO.eyebrow}</span>
              <GoldGradientText className="text-5xl md:text-7xl">{JOURNAL_HERO.name}</GoldGradientText>
              <span className="block text-2xl md:text-3xl mt-4 font-light tracking-wider">{JOURNAL_HERO.subtitle}</span>
            </h1>
            <DecoFrame className="max-w-3xl mx-auto p-6 md:p-8">
              <p className="text-base md:text-lg text-[var(--text-primary)] leading-relaxed">{JOURNAL_HERO.description}</p>
            </DecoFrame>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6 mt-10 w-full max-w-2xl">
              {JOURNAL_HERO.stats.map((s) => <StatCard key={s.label} value={s.value} label={s.label} />)}
            </div>
          </div>
        </HeroCard>
      </motion.div>

      <Divider />

      {/* Category filter */}
      <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="flex flex-wrap justify-center gap-3 mb-12">
        {JOURNAL_CATEGORIES.map((cat) => (
          <button key={cat} onClick={() => setActiveCategory(cat)} className={cn("filter-button", activeCategory === cat && "active")}>{cat}</button>
        ))}
      </motion.div>

      {/* Featured Post */}
      <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={VIEWPORT_OPTS} className="mb-12">
        <div className="blog-card">
          <div className="blog-image w-full h-52 flex items-center justify-center">
            <span className="text-6xl opacity-50 text-[var(--bg-card)]">{FEATURED_POST.emoji}</span>
          </div>
          <div className="p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <Badge>FEATURED</Badge>
              <Badge>{FEATURED_POST.category}</Badge>
              <span className="text-sm text-[var(--text-secondary)]">{FEATURED_POST.date}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-3 hover:text-[var(--border-primary)] transition-colors cursor-pointer">{FEATURED_POST.title}</h2>
            <p className="text-[var(--text-primary)] opacity-80 leading-relaxed mb-4">{FEATURED_POST.excerpt}</p>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {FEATURED_POST.tags.map((tag) => <span key={tag} className="blog-tag">{tag}</span>)}
            </div>
          </div>
          <div className="border-t border-[var(--border-secondary)] px-6 md:px-8 py-5 flex justify-between items-center">
            <span className="text-sm text-[var(--text-secondary)]">{FEATURED_POST.readTime}</span>
            <Link href={`/journal/${FEATURED_POST.slug}`} className="text-[var(--text-secondary)] z-20 relative font-bold tracking-wider hover:text-[var(--border-primary)] transition-colors hover:translate-x-1 inline-flex items-center gap-2 text-sm">READ FULL ARTICLE ✦</Link>
          </div>
        </div>
      </motion.div>

      {/* Blog grid */}
      <motion.div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT_OPTS}>
        {filtered.map((post) => (
          <motion.div key={post.id} variants={staggerItem}>
            <BlogCard post={post} />
          </motion.div>
        ))}
      </motion.div>

      {/* Quote */}
      <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={VIEWPORT_OPTS} className="mb-8">
        <div className="featured-quote">
          <p className="text-[var(--text-primary)] text-lg leading-relaxed relative z-10 pt-4">{QUOTE.text}</p>
          <p className="font-bold text-[var(--border-primary)] mt-4">{QUOTE.author}</p>
        </div>
      </motion.div>
    </Container>
  );
}
