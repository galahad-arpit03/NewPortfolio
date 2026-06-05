"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ABOUT_HERO,
  ABOUT_STATS,
  EDUCATION,
  EXPERIENCE,
  HOBBIES,
  PHILOSOPHY,
  CERTIFICATIONS,
  TRAININGS,
  ACHIEVEMENTS,
} from "@/features/about/AboutData";
import { Container } from "@/components/layout/Container";
import { HeroCard, DecoFrame } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Divider } from "@/components/ui/Divider";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatCard } from "@/components/ui/StatCard";
import { GoldGradientText, SignatureLine } from "@/components/typography/Typography";
import { fadeInUp, staggerContainer, staggerItem, slideInLeft, slideInRight, VIEWPORT_OPTS } from "@/lib/animations";

export function AboutPageClient() {
  return (
    <Container className="py-8">
      {/* ── Hero ── */}
      <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
        <HeroCard className="p-8 md:p-14 mb-8">
          <div className="flex flex-col md:flex-row items-start gap-12">
            {/* Left – profile */}
            <motion.div className="w-full md:w-1/3" variants={slideInLeft} initial="hidden" animate="visible">
              <div className="profile-photo-frame">
                <div className="w-full h-full bg-gradient-to-br from-[var(--border-secondary)] to-[var(--border-primary)] flex items-center justify-center">
                  <svg className="w-32 h-32 text-[var(--bg-card)]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-8">
                {ABOUT_STATS.map((stat) => (
                  <StatCard key={stat.id} value={stat.value} label={stat.label} />
                ))}
              </div>
            </motion.div>

            {/* Right – content */}
            <motion.div className="w-full md:w-2/3" variants={slideInRight} initial="hidden" animate="visible">
              <div className="flex flex-wrap items-center gap-4 mb-6">
                {ABOUT_HERO.badges.map((b) => <Badge key={b}>{b}</Badge>)}
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--text-primary)] leading-tight mb-6">
                <span className="block text-xl tracking-[8px] mb-4">{ABOUT_HERO.eyebrow}</span>
                <GoldGradientText className="text-5xl md:text-7xl">{ABOUT_HERO.name}</GoldGradientText>
                <span className="block text-2xl md:text-3xl mt-4 font-light tracking-wider">{ABOUT_HERO.subtitle}</span>
              </h1>

              <DecoFrame className="p-6 md:p-8 mb-8">
                <p className="text-lg text-[var(--text-primary)] leading-relaxed mb-4">{ABOUT_HERO.description1}</p>
                <p className="text-lg text-[var(--text-primary)] leading-relaxed">{ABOUT_HERO.description2}</p>
                <SignatureLine className="mt-6 text-xl">{ABOUT_HERO.signature}</SignatureLine>
              </DecoFrame>

              <div className="grid grid-cols-3 gap-4 mt-6">
                {ABOUT_HERO.focusAreas.map((area) => (
                  <div key={area.label} className="text-center">
                    <div className="deco-icon w-14 h-14 md:w-16 md:h-16 mx-auto mb-3">
                      <span className="text-xl md:text-2xl">{area.icon}</span>
                    </div>
                    <span className="text-xs md:text-sm font-bold text-[var(--text-primary)] tracking-wider">{area.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </HeroCard>
      </motion.div>

      <Divider />

      {/* ── Timeline ── */}
      <motion.section className="mb-12" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT_OPTS}>
        <motion.div variants={staggerItem} className="mb-10">
          <SectionHeader eyebrow="MY JOURNEY" title="EDUCATION & EXPERIENCE" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Education */}
          <motion.div variants={staggerItem}>
            <div className="art-deco-card p-8">
              <div className="flex items-center gap-4 mb-6 pt-2">
                <div className="deco-icon w-14 h-14"><span className="text-2xl">🎓</span></div>
                <h3 className="text-2xl font-bold text-[var(--text-primary)]">EDUCATION</h3>
              </div>
              {EDUCATION.map((entry) => (
                <div key={entry.id} className="timeline-item">
                  <div className="text-sm text-[var(--text-secondary)] tracking-widest mb-1">{entry.period}</div>
                  <div className="text-lg font-bold text-[var(--text-primary)] mb-1">{entry.title}</div>
                  <div className="text-base text-[var(--border-primary)] italic mb-2">{entry.organization}</div>
                  <div className="text-[var(--text-primary)] opacity-80 text-sm leading-relaxed">{entry.description}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Experience */}
          <motion.div variants={staggerItem}>
            <div className="art-deco-card p-8">
              <div className="flex items-center gap-4 mb-6 pt-2">
                <div className="deco-icon w-14 h-14"><span className="text-2xl">💼</span></div>
                <h3 className="text-2xl font-bold text-[var(--text-primary)]">EXPERIENCE</h3>
              </div>
              {EXPERIENCE.map((entry) => (
                <div key={entry.id} className="timeline-item">
                  <div className="text-sm text-[var(--text-secondary)] tracking-widest mb-1">{entry.period}</div>
                  <div className="text-lg font-bold text-[var(--text-primary)] mb-1">{entry.title}</div>
                  <div className="text-base text-[var(--border-primary)] italic mb-2">{entry.organization}</div>
                  <div className="text-[var(--text-primary)] opacity-80 text-sm leading-relaxed">{entry.description}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>

      <Divider />

      {/* ── Certifications & Training ── */}
      <motion.section className="mb-12" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT_OPTS}>
        <motion.div variants={staggerItem} className="mb-10">
          <SectionHeader eyebrow="QUALIFICATIONS" title="CERTIFICATIONS & TRAININGS" eyebrowChar="◈" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Certifications */}
          <motion.div variants={staggerItem}>
            <div className="art-deco-card p-8 h-full">
              <div className="flex items-center gap-4 mb-6 pt-2">
                <div className="deco-icon w-14 h-14"><span className="text-2xl">📜</span></div>
                <h3 className="text-2xl font-bold text-[var(--text-primary)]">CERTIFICATIONS</h3>
              </div>
              <div className="space-y-6">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.id} className="flex gap-4 border-b border-[var(--border-secondary)] pb-4 last:border-none last:pb-0">
                    <div className="text-[var(--border-primary)] text-xl pt-0.5">✦</div>
                    <div>
                      <div className="text-lg font-bold text-[var(--text-primary)]">{cert.title}</div>
                      <div className="text-sm text-[var(--text-secondary)] tracking-wider mt-1">{cert.issuer.toUpperCase()}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Trainings */}
          <motion.div variants={staggerItem}>
            <div className="art-deco-card p-8 h-full">
              <div className="flex items-center gap-4 mb-6 pt-2">
                <div className="deco-icon w-14 h-14"><span className="text-2xl">🧠</span></div>
                <h3 className="text-2xl font-bold text-[var(--text-primary)]">TRAINING & WORKSHOPS</h3>
              </div>
              <div className="space-y-6">
                {TRAININGS.map((train) => (
                  <div key={train.id} className="flex gap-4 border-b border-[var(--border-secondary)] pb-4 last:border-none last:pb-0">
                    <div className="text-[var(--border-primary)] text-xl pt-0.5">◈</div>
                    <div>
                      <div className="text-lg font-bold text-[var(--text-primary)]">{train.title}</div>
                      <div className="text-sm text-[var(--text-secondary)] tracking-wider mt-1">{train.provider.toUpperCase()}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      <Divider />

      {/* ── Achievements ── */}
      <motion.section className="mb-12" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT_OPTS}>
        <motion.div variants={staggerItem} className="mb-10">
          <SectionHeader eyebrow="MILESTONES" title="ACHIEVEMENTS & ACTIVITIES" eyebrowChar="✦" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS.map((ach) => (
            <motion.div key={ach.id} variants={staggerItem}>
              <div className="art-deco-card p-6 h-full flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4 pt-2">
                    <div className="deco-icon w-12 h-12">
                      <span className="text-xl">🌟</span>
                    </div>
                    <span className="text-xs font-mono text-[var(--text-secondary)] tracking-widest uppercase">✦ AWARD</span>
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">{ach.title}</h3>
                  <div className="text-sm text-[var(--border-primary)] italic mb-3 font-semibold">{ach.role}</div>
                  <p className="text-[var(--text-primary)] opacity-85 text-xs leading-relaxed">{ach.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <Divider />

      {/* ── Hobbies ── */}
      <motion.section className="mb-12" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT_OPTS}>
        <motion.div variants={staggerItem} className="mb-10">
          <SectionHeader eyebrow="BEYOND CODE" title="HOBBIES & INTERESTS" />
        </motion.div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
          {HOBBIES.map((hobby) => (
            <motion.div key={hobby.id} variants={staggerItem}>
              <div className="hobby-card">
                <div className="text-4xl md:text-5xl mb-3">{hobby.icon}</div>
                <div className="text-sm md:text-base font-bold text-[var(--text-primary)] tracking-wider">{hobby.title}</div>
                <div className="text-xs text-[var(--text-secondary)] mt-2">{hobby.subtitle}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ── Philosophy ── */}
      <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={VIEWPORT_OPTS} className="mb-8">
        <div className="art-deco-card p-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="deco-icon w-20 h-20 md:w-24 md:h-24 flex-shrink-0">
              <span className="text-3xl md:text-4xl">{PHILOSOPHY.icon}</span>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-[var(--text-primary)] mb-3">MY PHILOSOPHY</h3>
              <p className="text-base md:text-lg text-[var(--text-primary)] opacity-80 leading-relaxed">{PHILOSOPHY.quote}</p>
              <SignatureLine className="mt-4 text-xl">{PHILOSOPHY.signature}</SignatureLine>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── CTA ── */}
      <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={VIEWPORT_OPTS}>
        <div className="art-deco-card p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="deco-icon w-20 h-20"><span className="text-3xl">🤝</span></div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)]">LET&apos;S CONNECT</h3>
                <p className="text-[var(--text-primary)] opacity-80 text-lg mt-1">Interested in working together? Let&apos;s talk.</p>
              </div>
            </div>
            <Link href="/contact" className="deco-button px-8 py-3">
              <span className="flex items-center gap-2"><span>✦</span> GET IN TOUCH</span>
            </Link>
          </div>
        </div>
      </motion.div>
    </Container>
  );
}
