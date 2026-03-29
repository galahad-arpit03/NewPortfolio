"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CONTACT_HERO, CONTACT_INFO, QUICK_CONTACT, FAQ } from "@/features/contact/ContactData";
import { Container } from "@/components/layout/Container";
import { HeroCard, DecoFrame } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Divider } from "@/components/ui/Divider";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GoldGradientText } from "@/components/typography/Typography";
import { fadeInUp, staggerContainer, staggerItem, slideInLeft, slideInRight, VIEWPORT_OPTS } from "@/lib/animations";

export function ContactPageClient() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "", subscribe: false });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  }

  return (
    <Container className="py-8">
      {/* Hero */}
      <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
        <HeroCard className="p-8 md:p-14 mb-8">
          <div className="flex flex-col items-center text-center">
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              {CONTACT_HERO.badges.map((b) => <Badge key={b}>{b}</Badge>)}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-[var(--text-primary)] leading-tight mb-6">
              <span className="block text-xl tracking-[6px] md:tracking-[8px] mb-4">{CONTACT_HERO.eyebrow}</span>
              <GoldGradientText className="text-5xl md:text-7xl">{CONTACT_HERO.name}</GoldGradientText>
              <span className="block text-2xl md:text-3xl mt-4 font-light tracking-wider">{CONTACT_HERO.subtitle}</span>
            </h1>
            <DecoFrame className="max-w-3xl mx-auto p-6 md:p-8">
              <p className="text-base md:text-lg text-[var(--text-primary)] leading-relaxed">{CONTACT_HERO.description}</p>
              <div className="flex items-center justify-center gap-2 mt-4">
                <span className="status-dot" />
                <span className="text-sm text-[var(--text-secondary)]">Available for projects and opportunities</span>
              </div>
            </DecoFrame>
          </div>
        </HeroCard>
      </motion.div>

      <Divider />

      {/* Contact Grid */}
      <motion.div className="grid md:grid-cols-3 gap-8 mb-12" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT_OPTS}>
        {/* Contact Info */}
        <motion.div variants={slideInLeft} className="md:col-span-1">
          <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-6 flex items-center gap-3">
            <div className="deco-icon w-10 h-10 text-lg">📬</div>
            CONTACT INFO
          </h2>

          {CONTACT_INFO.map((info) => (
            <div key={info.id} className="contact-info-item">
              <div className="w-12 h-12 border-2 border-[var(--border-primary)] flex items-center justify-center text-2xl bg-[var(--bg-card)] flex-shrink-0">{info.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-[var(--text-secondary)] tracking-widest mb-1">{info.label}</div>
                {info.href ? (
                  <a href={info.href} className="text-base font-semibold text-[var(--text-primary)] hover:text-[var(--border-primary)] transition-colors break-all">{info.value}</a>
                ) : (
                  <div className="text-base font-semibold text-[var(--text-primary)]">{info.value}</div>
                )}
              </div>
            </div>
          ))}

          <div className="art-deco-card p-4 mt-6">
            <div className="flex items-center gap-3 pt-2">
              <span className="text-2xl">⚡</span>
              <div>
                <div className="text-xs text-[var(--text-secondary)] tracking-widest">TYPICAL RESPONSE TIME</div>
                <div className="text-base font-bold text-[var(--text-primary)] mt-0.5">{"< 24 hours"}</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div variants={slideInRight} className="md:col-span-2">
          <div className="art-deco-card p-6 md:p-8">
            <div className="flex items-center gap-4 mb-6 pt-2">
              <div className="deco-icon w-14 h-14"><span className="text-2xl">📝</span></div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-[var(--text-primary)]">SEND A MESSAGE</h2>
                <p className="text-[var(--text-secondary)] text-sm mt-0.5">I&apos;ll get back to you within 24 hours</p>
              </div>
            </div>

            {submitted && (
              <div className="bg-[var(--bg-card)] border-2 border-emerald-500 p-5 text-center mb-6 shadow-[8px_8px_0_var(--shadow-sec)]">
                <div className="text-4xl mb-2">✓</div>
                <div className="text-xl font-bold text-[var(--text-primary)] mb-1">MESSAGE SENT!</div>
                <p className="text-[var(--text-primary)] opacity-80">Thank you for reaching out. I&apos;ll get back to you soon.</p>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label className="form-label">NAME</label>
                  <input type="text" className="form-input" placeholder="John Doe" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div>
                  <label className="form-label">EMAIL</label>
                  <input type="email" className="form-input" placeholder="john@example.com" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
              </div>

              <div className="mb-5">
                <label className="form-label">SUBJECT</label>
                <input type="text" className="form-input" placeholder="Project Inquiry / Collaboration / Hello" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
              </div>

              <div className="mb-5">
                <label className="form-label">MESSAGE</label>
                <textarea rows={6} className="form-input resize-none" placeholder="Tell me about your project or just say hello..." required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="subscribe" className="w-4 h-4 accent-[var(--border-primary)]" checked={form.subscribe} onChange={(e) => setForm({ ...form, subscribe: e.target.checked })} />
                  <label htmlFor="subscribe" className="text-sm text-[var(--text-primary)]">Subscribe to journal</label>
                </div>
                <button type="submit" className="deco-button px-8 py-3">
                  <span className="flex items-center gap-2">
                    <span>✦</span> SEND MESSAGE <span>✦</span>
                  </span>
                </button>
              </div>
            </form>
          </div>

          {/* Quick contact options */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            {QUICK_CONTACT.map((qc) => (
              <div key={qc.id} className="art-deco-card p-4 text-center cursor-pointer hover:scale-105 transition-transform">
                <span className="text-2xl md:text-3xl block mb-2">{qc.icon}</span>
                <span className="text-xs md:text-sm font-bold text-[var(--text-primary)]">{qc.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      <Divider />

      {/* FAQ */}
      <motion.section className="mb-12" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={VIEWPORT_OPTS}>
        <motion.div variants={staggerItem} className="mb-10">
          <SectionHeader eyebrow="COMMON QUESTIONS" title="FAQ" />
        </motion.div>
        <div className="grid md:grid-cols-2 gap-6">
          {FAQ.map((faq) => (
            <motion.div key={faq.id} variants={staggerItem}>
              <div className="art-deco-card p-6">
                <h3 className="text-lg md:text-xl font-bold text-[var(--text-primary)] mb-3 flex items-center gap-2 pt-2">
                  <span className="text-[var(--border-primary)] flex-shrink-0">✦</span>
                  {faq.question}
                </h3>
                <p className="text-[var(--text-primary)] opacity-80 leading-relaxed text-sm md:text-base">{faq.answer}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Bottom CTA */}
      <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={VIEWPORT_OPTS}>
        <div className="art-deco-card p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="deco-icon w-20 h-20 flex-shrink-0"><span className="text-3xl">⚡</span></div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)]">READY TO BUILD SOMETHING?</h3>
                <p className="text-[var(--text-primary)] opacity-80 text-lg mt-1">Let&apos;s turn your idea into reality.</p>
              </div>
            </div>
            <button onClick={() => document.querySelector("form")?.scrollIntoView({ behavior: "smooth" })} className="deco-button px-8 py-3 flex-shrink-0">
              <span className="flex items-center gap-2"><span>✦</span> START A PROJECT</span>
            </button>
          </div>
        </div>
      </motion.div>
    </Container>
  );
}
