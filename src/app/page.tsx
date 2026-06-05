"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { HERO_DATA, FEATURED_PROJECTS, LATEST_JOURNAL } from "@/features/landing/HeroData";
import { Container } from "@/components/layout/Container";
import { HeroCard, DecoFrame } from "@/components/ui/Card";
import { Badge, Pill } from "@/components/ui/Badge";
import { Divider } from "@/components/ui/Divider";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GoldGradientText, SignatureLine } from "@/components/typography/Typography";
import { fadeInUp, staggerContainer, staggerItem, slideInLeft, slideInRight, VIEWPORT_OPTS } from "@/lib/animations";

// Social icon paths
const GitHubIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.604-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);
const LinkedInIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);
const TwitterIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.937 4.937 0 004.604 3.417 9.868 9.868 0 01-6.102 2.104c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.054 0 13.999-7.496 13.999-13.986 0-.209 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
  </svg>
);
const InstagramIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
  </svg>
);

export default function HomePage() {
  return (
    <Container className="py-8">
      {/* ── Hero Section ───────────────────────────────── */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        <HeroCard className="p-8 md:p-14 mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            {/* Left */}
            <div className="flex-1">
              <motion.div
                className="flex flex-wrap items-center gap-4 mb-8"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                {HERO_DATA.badges.map((badge) => (
                  <motion.div key={badge} variants={staggerItem}>
                    <Badge>{badge}</Badge>
                  </motion.div>
                ))}
              </motion.div>

              <motion.h1
                className="text-5xl md:text-6xl lg:text-7xl font-bold text-[var(--text-primary)] leading-tight"
                variants={slideInLeft}
                initial="hidden"
                animate="visible"
              >
                <span className="block text-xl md:text-2xl tracking-[6px] md:tracking-[8px] mb-4">
                  {HERO_DATA.eyebrow}
                </span>
                <GoldGradientText className="text-6xl md:text-7xl">{HERO_DATA.name}</GoldGradientText>
                <span className="block text-2xl md:text-3xl mt-4 font-light tracking-wider">
                  {HERO_DATA.subtitle}
                </span>
                <span className="block text-lg md:text-xl mt-2 text-[var(--text-secondary)]">
                  {HERO_DATA.tagline}
                </span>
              </motion.h1>

              <motion.div
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.3 }}
              >
                <DecoFrame className="mt-8 p-6 max-w-2xl">
                  <p className="text-lg text-[var(--text-primary)] leading-relaxed">
                    {HERO_DATA.description}
                  </p>
                  <SignatureLine className="mt-4">{HERO_DATA.signature}</SignatureLine>
                </DecoFrame>
              </motion.div>

              <motion.div
                className="flex flex-wrap gap-5 mt-10"
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.4 }}
              >
                <Link href="/work" className="deco-button flex items-center group px-8 py-4 text-lg">
                  <span>VIEW PROJECTS</span>
                  <span className="ml-3 text-xl group-hover:translate-x-1 transition-transform">✦</span>
                </Link>
                <Link href="/journal" className="deco-button-outline flex items-center group px-8 py-4 text-lg">
                  <span>READ JOURNAL</span>
                  <span className="ml-3 text-xl group-hover:translate-x-1 transition-transform">◈</span>
                </Link>
              </motion.div>

              {/* Tech stack */}
              <motion.div
                className="mt-12"
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.5 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-0.5 bg-[var(--border-primary)]" />
                  <span className="text-sm tracking-[4px] text-[var(--text-secondary)]">CRAFTED WITH</span>
                  <span className="w-8 h-0.5 bg-[var(--border-primary)]" />
                </div>
                <div className="flex flex-wrap gap-3">
                  {HERO_DATA.craftedWith.map((tech, i) => (
                    <Pill key={tech} active={i === HERO_DATA.craftedWith.length - 1}>{tech}</Pill>
                  ))}
                  <Pill active>+6</Pill>
                </div>
              </motion.div>
            </div>

            {/* Right - Profile */}
            <motion.div
              className="flex-1 max-w-sm md:max-w-md w-full"
              variants={slideInRight}
              initial="hidden"
              animate="visible"
            >
              <div className="relative w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] md:w-[350px] md:h-[350px] lg:w-[380px] lg:h-[380px] mx-auto">
                {/* Profile frame */}
                <div className="deco-frame w-full h-full">
                  <div className="w-full h-full bg-gradient-to-br from-[var(--border-secondary)] to-[var(--border-primary)] flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10">
                      <div className="ornament text-4xl">◈ ✦ ◈ ✦</div>
                    </div>
                    <svg className="w-36 h-36 md:w-48 md:h-48 text-[var(--bg-card)]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                  </div>
                </div>

                {/* Float cards */}
                <div className="flex flex-row gap-4 mt-6 md:mt-0 md:contents">
                  <div className="flex-1 md:absolute md:-bottom-6 md:-left-6 art-deco-card p-4 z-10">
                    <div className="flex items-center space-x-3">
                      <div className="deco-icon w-12 h-12"><span className="text-xl">⚙️</span></div>
                      <div>
                        <div className="text-xl md:text-2xl font-bold gold-gradient">2</div>
                        <div className="text-[10px] md:text-xs tracking-wider text-[var(--text-primary)]">INTERNSHIPS</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 md:absolute md:-top-6 md:-right-6 art-deco-card p-4 z-10">
                    <div className="flex items-center space-x-3">
                      <div className="deco-icon w-12 h-12"><span className="text-xl">✦</span></div>
                      <div>
                        <div className="text-xl md:text-2xl font-bold gold-gradient">10+</div>
                        <div className="text-[10px] md:text-xs tracking-wider text-[var(--text-primary)]">PROJECTS</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Corner accents */}
                <div className="hidden md:block absolute top-10 -left-10 text-6xl opacity-10 rotate-12" style={{ color: "var(--ornament-color)" }}>◈</div>
                <div className="hidden md:block absolute bottom-10 -right-10 text-6xl opacity-10 -rotate-12" style={{ color: "var(--ornament-color)" }}>✦</div>
              </div>
            </motion.div>
          </div>
        </HeroCard>
      </motion.div>

      <Divider />

      {/* ── Featured Projects ───────────────────────────── */}
      <motion.section
        className="mb-12"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_OPTS}
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-4">
          <motion.div variants={staggerItem}>
            <SectionHeader eyebrow="SELECTED WORKS" title="FEATURED PROJECTS" />
          </motion.div>
          <motion.div variants={staggerItem}>
            <Link href="/work" className="deco-button-outline flex items-center group px-6 py-3">
              <span>VIEW ALL</span>
              <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {FEATURED_PROJECTS.map((project) => (
            <motion.div key={project.id} variants={staggerItem}>
              <div className="art-deco-card p-6 h-full">
                <div className="flex items-start justify-between mb-4 pt-2">
                  <div className="deco-icon w-14 h-14">
                    {project.svgPath ? (
                      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={project.svgPath} />
                      </svg>
                    ) : (
                      <span className="text-2xl">{project.emoji}</span>
                    )}
                  </div>
                  {project.version && (
                    <span className="text-sm font-mono text-[var(--text-secondary)]">{project.version}</span>
                  )}
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-[var(--text-primary)] mb-3">{project.title}</h3>
                <p className="text-[var(--text-primary)] opacity-80 mb-4 text-sm">{project.description}</p>

                {project.stats && (
                  <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-secondary)] rounded-sm p-3 mb-4" style={{ boxShadow: "inset 3px 3px 0 var(--shadow)" }}>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      {project.stats.map((stat) => (
                        <div key={stat.label}>
                          <div className="text-base font-bold gold-gradient">{stat.value}</div>
                          <div className="text-xs text-[var(--text-primary)]">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="deco-pill text-xs">{tag}</span>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t-2 border-[var(--border-secondary)] pt-4">
                  <Link href="/work" className="text-[var(--text-secondary)] font-bold tracking-wider text-sm hover:text-[var(--border-primary)] transition-colors">
                    ✦ VIEW CASE
                  </Link>
                  <span className="w-2 h-2 bg-[var(--border-primary)] rounded-full" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <Divider />

      {/* ── Latest Journal ──────────────────────────────── */}
      <motion.section
        className="mb-12"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_OPTS}
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-4">
          <motion.div variants={staggerItem}>
            <SectionHeader eyebrow="LATEST WRITINGS" title="DEV JOURNAL" eyebrowChar="◈" />
          </motion.div>
          <motion.div variants={staggerItem}>
            <Link href="/journal" className="deco-button-outline flex items-center group px-6 py-3">
              <span>READ ALL</span>
              <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {LATEST_JOURNAL.map((post) => (
            <motion.div key={post.id} variants={staggerItem}>
              <div className="art-deco-card p-6 h-full flex flex-col relative overflow-hidden group/card">
                <Link href={`/journal/${post.slug}`} className="absolute inset-0 z-10" aria-label={`Read ${post.title}`} />
                <div className="flex items-center gap-3 mb-4 pt-2 relative z-20 pointer-events-none">
                  <Pill active>{post.category}</Pill>
                  <span className="text-sm text-[var(--text-primary)] tracking-wider">{post.date}</span>
                </div>
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3 flex-1 relative z-20 pointer-events-none group-hover/card:text-[var(--border-primary)] transition-colors">{post.title}</h3>
                <p className="text-[var(--text-primary)] opacity-80 mb-4 text-sm relative z-20 pointer-events-none">{post.excerpt}</p>
                <div className="flex items-center justify-between relative z-20 pointer-events-none">
                  <span className="text-[var(--text-secondary)] font-medium tracking-wider text-sm group-hover/card:text-[var(--border-primary)] transition-colors group-hover/card:translate-x-1 inline-block">
                    READ ENTRY ✦
                  </span>
                  <span className="text-xs text-[var(--text-primary)]">{post.readTime}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ── Contact CTA ─────────────────────────────────── */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_OPTS}
        className="mb-8"
      >
        <div className="art-deco-card p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="deco-icon w-20 h-20 flex-shrink-0">
                <span className="text-3xl">✉️</span>
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)]">LET&apos;S CREATE TOGETHER</h3>
                <p className="text-[var(--text-primary)] opacity-80 text-lg mt-1">Have a project in mind? I&apos;m just a message away.</p>
                <SignatureLine className="mt-3 text-xl">Start a conversation</SignatureLine>
              </div>
            </div>
            <div className="flex gap-4 flex-shrink-0 flex-wrap justify-center sm:justify-end">
              {[
                { Icon: GitHubIcon, href: "https://github.com/galahad-arpit03" },
                { Icon: LinkedInIcon, href: "https://www.linkedin.com/in/arpitgdev/" },
                { Icon: TwitterIcon, href: "https://x.com/thearpitg" },
                { Icon: InstagramIcon, href: "https://www.instagram.com/therlarpit" },
              ].map(({ Icon, href }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="deco-icon w-12 h-12 flex items-center justify-center border-2 border-[var(--border-secondary)] hover:border-[var(--border-primary)] rounded">
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </Container>
  );
}
