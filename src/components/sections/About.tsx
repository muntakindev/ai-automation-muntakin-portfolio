"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-6 py-24"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-blue-400 dark:text-blue-400 uppercase tracking-widest mb-4">
            About Me
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mb-8 text-[var(--foreground)]">
            Building Intelligent
            <span className="text-blue-500"> AI Solutions</span>
          </h2>

          <p className="text-[var(--muted-light)] text-lg max-w-3xl mx-auto">
            I'm Muntakin, an AI Automation Specialist helping businesses save
            time and increase productivity through intelligent workflows,
            chatbots and automation systems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mt-20">
          <div className="glass-morphism rounded-3xl p-8 text-center">
            <h3 className="text-5xl font-bold text-blue-500">10+</h3>
            <p className="text-[var(--muted-light)] mt-4">Projects Built</p>
          </div>

          <div className="glass-morphism rounded-3xl p-8 text-center">
            <h3 className="text-5xl font-bold text-blue-500">5+</h3>
            <p className="text-[var(--muted-light)] mt-4">Technologies</p>
          </div>

          <div className="glass-morphism rounded-3xl p-8 text-center">
            <h3 className="text-5xl font-bold text-blue-500">24/7</h3>
            <p className="text-[var(--muted-light)] mt-4">AI Solutions</p>
          </div>
        </div>
      </div>
    </section>
  );
}