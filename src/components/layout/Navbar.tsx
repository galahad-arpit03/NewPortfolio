"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_LINKS } from "@/constants/navigation";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="nav-deco sticky top-0 z-50 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="deco-icon w-12 h-12 flex-shrink-0">
              <span className="text-2xl font-bold text-[var(--border-primary)]">A</span>
            </div>
            <div>
              <span className="font-bold text-2xl text-[var(--text-primary)] tracking-wider block">ARPIT</span>
              <span className="text-xs tracking-[3px] text-[var(--text-secondary)]">DEVELOPER</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "nav-link-deco",
                  pathname === link.href && "active"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center space-x-3">
            <ThemeToggle />
            <Link
              href="/resume.pdf"
              className="deco-button hidden sm:inline-flex items-center text-sm px-5 py-2.5"
              target="_blank"
            >
              <span className="mr-2">✦</span>
              RESUME
            </Link>

            {/* Mobile hamburger */}
            <button
              className="md:hidden flex flex-col gap-1.5 p-2 text-[var(--text-primary)]"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span
                className={cn(
                  "block w-6 h-0.5 bg-[var(--border-primary)] transition-all duration-300",
                  menuOpen && "rotate-45 translate-y-2"
                )}
              />
              <span
                className={cn(
                  "block w-6 h-0.5 bg-[var(--border-primary)] transition-all duration-300",
                  menuOpen && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "block w-6 h-0.5 bg-[var(--border-primary)] transition-all duration-300",
                  menuOpen && "-rotate-45 -translate-y-2"
                )}
              />
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden border-t-2 border-[var(--border-secondary)] bg-[var(--nav-bg)]"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col space-y-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "text-[var(--text-primary)] font-medium uppercase tracking-widest text-sm py-2 border-b border-[var(--border-secondary)]",
                    pathname === link.href && "text-[var(--border-primary)] font-bold"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/resume.pdf"
                className="deco-button inline-flex items-center justify-center text-sm px-5 py-2.5"
                target="_blank"
              >
                <span className="mr-2">✦</span>
                RESUME
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
