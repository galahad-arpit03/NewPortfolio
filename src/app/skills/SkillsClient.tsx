"use client";

import { motion } from "framer-motion";
import {
  SKILLS_HERO,
  SKILL_CATEGORIES,
  SOFT_SKILLS,
  ADDITIONAL_EXPERTISE,
  LANGUAGES_KNOWN,
} from "@/features/skills/SkillsData";
import { Container } from "@/components/layout/Container";
import { HeroCard, DecoFrame } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Divider } from "@/components/ui/Divider";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatCard } from "@/components/ui/StatCard";
import { GoldGradientText } from "@/components/typography/Typography";
import { fadeInUp, staggerContainer, staggerItem, VIEWPORT_OPTS } from "@/lib/animations";

function SkillBar({ name, level }: { name: string; level: number }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1 text-[var(--text-primary)] font-medium text-sm">
        <span>{name}</span>
        <span>{level}%</span>
      </div>
      <div className="skill-bar" style={{ "--skill-level": `${level}%` } as React.CSSProperties} />
    </div>
  );
}

export function SkillsPageClient() {
  return (
    <Container className="py-8">
      {/* Hero */}
      <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
        <HeroCard className="p-8 md:p-14 mb-8">
          <div className="flex flex-col items-center text-center">
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              {SKILLS_HERO.badges.map((b) => <Badge key={b}>{b}</Badge>)}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-[var(--text-primary)] leading-tight mb-6">
              <span className="block text-xl tracking-[6px] md:tracking-[8px] mb-4">{SKILLS_HERO.eyebrow}</span>
              <GoldGradientText className="text-5xl md:text-7xl">{SKILLS_HERO.name}</GoldGradientText>
              <span className="block text-2xl md:text-3xl mt-4 font-light tracking-wider">{SKILLS_HERO.subtitle}</span>
            </h1>
            <DecoFrame className="max-w-3xl mx-auto p-6 md:p-8">
              <p className="text-base md:text-lg text-[var(--text-primary)] leading-relaxed">{SKILLS_HERO.description}</p>
            </DecoFrame>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6 mt-10 w-full max-w-3xl">
              {SKILLS_HERO.stats.map((s) => <StatCard key={s.label} value={s.value} label={s.label} />)}
            </div>
          </div>
        </HeroCard>
      </motion.div>

      <Divider />

      {/* Technical proficiency */}
      <motion.section className="mb-12" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT_OPTS}>
        <motion.div variants={staggerItem} className="mb-10">
          <SectionHeader eyebrow="CORE COMPETENCIES" title="TECHNICAL PROFICIENCY" />
        </motion.div>
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {SKILL_CATEGORIES.map((cat) => (
            <motion.div key={cat.id} variants={staggerItem}>
              <div className="skill-category h-full">
                <div className="flex items-center gap-4 mb-6">
                  <div className="deco-icon w-14 h-14 md:w-16 md:h-16"><span className="text-xl md:text-2xl">{cat.emoji}</span></div>
                  <h3 className="text-xl md:text-2xl font-bold text-[var(--text-primary)] border-b-2 border-[var(--border-primary)] pb-2 tracking-widest flex-1">{cat.title}</h3>
                </div>
                {cat.skills.map((skill) => (
                  <SkillBar key={skill.name} name={skill.name} level={skill.level} />
                ))}
                <div className="flex flex-wrap gap-2 mt-6">
                  {cat.tags.map((tag) => (
                    <span key={tag} className="bg-[var(--bg-card)] border-2 border-[var(--border-primary)] px-3 py-2 text-sm text-[var(--text-primary)] shadow-[4px_4px_0_var(--shadow-sec)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_var(--shadow)] hover:bg-[var(--border-primary)] hover:text-[var(--bg-card)] transition-all cursor-default">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <Divider />

      {/* Additional Expertise */}
      <motion.section className="mb-12" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT_OPTS}>
        <motion.div variants={staggerItem} className="mb-10">
          <SectionHeader eyebrow="DOMAINS & METHODS" title="ADDITIONAL EXPERTISE" eyebrowChar="◈" />
        </motion.div>
        <motion.div variants={staggerItem}>
          <div className="art-deco-card p-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
              {ADDITIONAL_EXPERTISE.map((exp, idx) => (
                <div key={exp} className="flex items-center gap-4 p-4 border border-[var(--border-secondary)] bg-[var(--bg-primary)] hover:border-[var(--border-primary)] transition-colors rounded-sm">
                  <div className="text-[var(--border-primary)] font-bold text-lg select-none">
                    {String(idx + 1).padStart(2, "0")}.
                  </div>
                  <span className="text-base text-[var(--text-primary)] tracking-wide font-medium">
                    {exp}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.section>

      <Divider />

      {/* Soft Skills & Languages */}
      <motion.section className="mb-12" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT_OPTS}>
        <motion.div variants={staggerItem} className="mb-10">
          <SectionHeader eyebrow="PEOPLE & CULTURE" title="SOFT SKILLS & LANGUAGES" eyebrowChar="✦" />
        </motion.div>
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {/* Soft Skills */}
          <motion.div variants={staggerItem}>
            <div className="art-deco-card p-8 h-full">
              <div className="flex items-center gap-4 mb-6 pt-2">
                <div className="deco-icon w-14 h-14"><span className="text-2xl">🧠</span></div>
                <h3 className="text-xl md:text-2xl font-bold text-[var(--text-primary)]">SOFT SKILLS</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {SOFT_SKILLS.map((skill) => (
                  <span key={skill} className="bg-[var(--bg-primary)] border-2 border-[var(--border-secondary)] hover:border-[var(--border-primary)] text-[var(--text-primary)] text-sm px-4 py-2 shadow-[2px_2px_0_var(--shadow-sec)] transition-all select-none font-medium">
                    ✦ {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Languages */}
          <motion.div variants={staggerItem}>
            <div className="art-deco-card p-8 h-full">
              <div className="flex items-center gap-4 mb-6 pt-2">
                <div className="deco-icon w-14 h-14"><span className="text-2xl">🌐</span></div>
                <h3 className="text-xl md:text-2xl font-bold text-[var(--text-primary)]">LANGUAGES KNOWN</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {LANGUAGES_KNOWN.map((lang) => (
                  <div key={lang.name} className="flex flex-col items-center justify-center gap-3 p-5 border-2 border-[var(--border-primary)] bg-[var(--bg-card)] shadow-[4px_4px_0_var(--shadow-sec)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_var(--shadow)] transition-all cursor-default text-center">
                    <span className="text-4xl">{lang.emoji}</span>
                    <span className="text-lg font-bold text-[var(--text-primary)] tracking-wider">{lang.name}</span>
                    <span className="text-xs font-mono text-[var(--border-primary)] tracking-widest font-bold bg-[var(--bg-primary)] px-2 py-0.5 border border-[var(--border-secondary)]">
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </Container>
  );
}
