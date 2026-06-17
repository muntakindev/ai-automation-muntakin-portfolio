"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-6xl mx-auto text-center">

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-blue-400 dark:text-blue-400 uppercase tracking-[5px] mb-8"
        >
          AI AUTOMATION SPECIALIST
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-6xl md:text-8xl font-bold leading-tight text-[var(--foreground)]"
        >
          Transforming Businesses
          <br />
          With <span className="text-blue-500">AI Automation</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-[var(--muted-light)] text-xl mt-10 max-w-4xl mx-auto"
        >
          I build intelligent AI workflows, chatbots and automation systems
          that save time, reduce costs and help businesses scale faster.
        </motion.p>

        <div className="flex flex-col sm:flex-row justify-center gap-6 mt-12">

          <a
            href="#projects"
            className="px-10 py-5 rounded-3xl bg-blue-600 hover:bg-blue-500 transition duration-300 font-semibold text-lg text-white"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="px-10 py-5 rounded-3xl border border-blue-500 glass-morphism hover:border-blue-400 transition duration-300 font-semibold text-lg text-[var(--foreground)]"
          >
            Contact Me
          </a>

        </div>

      </div>
    </section>
  );
}