"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/ui/ThemeToggle";

const navLinks = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-500 px-6 py-4",
        isScrolled ? "pt-4" : "pt-8"
      )}
    >
      <div
        className={cn(
          "max-w-7xl mx-auto flex items-center justify-between px-6 py-3 rounded-2xl transition-all duration-500",
          isScrolled
            ? "glass-morphism border-white/10"
            : "bg-transparent border-transparent"
        )}
      >
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Cpu size={20} className="text-white" />
          </div>

          <span className="text-xl font-bold tracking-tight text-[var(--foreground)]">
            MUNTAKIN<span className="text-blue-500">.</span>AI
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[var(--muted-light)] hover:text-[var(--foreground)] transition"
            >
              {link.name}
            </a>
          ))}

          <ThemeToggle />

          <a
            href="#contact"
            className="bg-blue-600 px-5 py-2 rounded-xl font-semibold hover:bg-blue-500 transition text-white"
          >
            Contact Me
          </a>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-[var(--foreground)]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass-morphism p-6 mt-4 rounded-2xl md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-[var(--muted-light)] hover:text-[var(--foreground)] transition"
                >
                  {link.name}
                </a>
              ))}

              
              <a
                href="#contact"
                className="bg-blue-600 px-5 py-2 rounded-xl font-semibold text-center text-white"
              >
                Contact Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}