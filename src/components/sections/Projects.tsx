"use client";

import { motion } from "framer-motion";

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen px-6 py-24"
    >
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-blue-400 dark:text-blue-400 uppercase tracking-widest mb-4">
            PROJECTS
          </p>

          <h2 className="text-5xl md:text-7xl font-bold text-[var(--foreground)]">
            Featured <span className="text-blue-500">Projects</span>
          </h2>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
                delayChildren: 0.1,
              },
            },
          }}
        >

          <motion.div 
            className="glass-morphism rounded-3xl p-8 flex flex-col"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold mb-6 text-[var(--foreground)]">
              AI Customer Support Chatbot
            </h3>

            <p className="text-[var(--muted-light)] mb-8">
              AI chatbot for answering customer questions and generating leads.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <motion.span 
                className="bg-blue-600 px-4 py-2 rounded-full text-white"
                whileHover={{ scale: 1.1 }}
              >
                OpenAI
              </motion.span>
              <motion.span 
                className="bg-blue-600 px-4 py-2 rounded-full text-white"
                whileHover={{ scale: 1.1 }}
              >
                WhatsApp API
              </motion.span>
              <motion.span 
                className="bg-blue-600 px-4 py-2 rounded-full text-white"
                whileHover={{ scale: 1.1 }}
              >
                n8n
              </motion.span>
            </div>

            <div className="flex justify-center mt-auto pt-4">
              <motion.a
                href="#"
                className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-400 text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg transition duration-300"
                whileHover={{ scale: 1.08, boxShadow: "0 0 30px rgba(236, 72, 153, 0.6)" }}
                whileTap={{ scale: 0.95 }}
              >
                View Project
              </motion.a>
            </div>
          </motion.div>

          <motion.div 
            className="glass-morphism rounded-3xl p-8 flex flex-col"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold mb-6 text-[var(--foreground)]">
              Email & CRM Automation
            </h3>

            <p className="text-[var(--muted-light)] mb-8">
              Automated follow-ups and customer management workflows.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <motion.span 
                className="bg-blue-600 px-4 py-2 rounded-full text-white"
                whileHover={{ scale: 1.1 }}
              >
                Gmail
              </motion.span>
              <motion.span 
                className="bg-blue-600 px-4 py-2 rounded-full text-white"
                whileHover={{ scale: 1.1 }}
              >
                Google Sheets
              </motion.span>
              <motion.span 
                className="bg-blue-600 px-4 py-2 rounded-full text-white"
                whileHover={{ scale: 1.1 }}
              >
                HubSpot
              </motion.span>
            </div>

            <div className="flex justify-center mt-auto pt-4">
              <motion.a
                href="#"
                className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-400 text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg transition duration-300"
                whileHover={{ scale: 1.08, boxShadow: "0 0 30px rgba(236, 72, 153, 0.6)" }}
                whileTap={{ scale: 0.95 }}
              >
                View Project
              </motion.a>
            </div>
          </motion.div>

          <motion.div 
            className="glass-morphism rounded-3xl p-8 flex flex-col"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold mb-6 text-[var(--foreground)]">
              AI Research Agent
            </h3>

            <p className="text-[var(--muted-light)] mb-8">
              AI-powered research and report generation system.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <motion.span 
                className="bg-blue-600 px-4 py-2 rounded-full text-white"
                whileHover={{ scale: 1.1 }}
              >
                Gemini API
              </motion.span>
              <motion.span 
                className="bg-blue-600 px-4 py-2 rounded-full text-white"
                whileHover={{ scale: 1.1 }}
              >
                LangChain
              </motion.span>
              <motion.span 
                className="bg-blue-600 px-4 py-2 rounded-full text-white"
                whileHover={{ scale: 1.1 }}
              >
                Python
              </motion.span>
            </div>

            <div className="flex justify-center mt-auto pt-4">
              <motion.a
                href="#"
                className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-400 text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg transition duration-300"
                whileHover={{ scale: 1.08, boxShadow: "0 0 30px rgba(236, 72, 153, 0.6)" }}
                whileTap={{ scale: 0.95 }}
              >
                View Project
              </motion.a>
            </div>
          </motion.div>

          <motion.div 
            className="glass-morphism rounded-3xl p-8 flex flex-col"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold mb-6 text-[var(--foreground)]">
              Appointment Booking Assistant
            </h3>

            <p className="text-[var(--muted-light)] mb-8">
              Automated scheduling and reminder system.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <motion.span 
                className="bg-blue-600 px-4 py-2 rounded-full text-white"
                whileHover={{ scale: 1.1 }}
              >
                Google Calendar
              </motion.span>
              <motion.span 
                className="bg-blue-600 px-4 py-2 rounded-full text-white"
                whileHover={{ scale: 1.1 }}
              >
                Telegram
              </motion.span>
              <motion.span 
                className="bg-blue-600 px-4 py-2 rounded-full text-white"
                whileHover={{ scale: 1.1 }}
              >
                OpenAI
              </motion.span>
            </div>

            <div className="flex justify-center mt-auto pt-4">
              <motion.a
                href="#"
                className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-400 text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg transition duration-300"
                whileHover={{ scale: 1.08, boxShadow: "0 0 30px rgba(236, 72, 153, 0.6)" }}
                whileTap={{ scale: 0.95 }}
              >
                View Project
              </motion.a>
            </div>
          </motion.div>

          <motion.div 
            className="glass-morphism rounded-3xl p-8 flex flex-col"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold mb-6 text-[var(--foreground)]">
              E-Commerce Automation
            </h3>

            <p className="text-[var(--muted-light)] mb-8">
              Automating order processing and customer notifications.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <motion.span 
                className="bg-blue-600 px-4 py-2 rounded-full text-white"
                whileHover={{ scale: 1.1 }}
              >
                Shopify
              </motion.span>
              <motion.span 
                className="bg-blue-600 px-4 py-2 rounded-full text-white"
                whileHover={{ scale: 1.1 }}
              >
                Webhooks
              </motion.span>
              <motion.span 
                className="bg-blue-600 px-4 py-2 rounded-full text-white"
                whileHover={{ scale: 1.1 }}
              >
                OpenAI
              </motion.span>
            </div>

            <div className="flex justify-center mt-auto pt-4">
              <motion.a
                href="#"
                className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-400 text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg transition duration-300"
                whileHover={{ scale: 1.08, boxShadow: "0 0 30px rgba(236, 72, 153, 0.6)" }}
                whileTap={{ scale: 0.95 }}
              >
                View Project
              </motion.a>
            </div>
          </motion.div>

          <motion.div 
            className="glass-morphism rounded-3xl p-8 flex flex-col"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold mb-6 text-[var(--foreground)]">
              Multi-Platform AI Agent
            </h3>

            <p className="text-[var(--muted-light)] mb-8">
              AI assistant integrated with multiple platforms.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <motion.span 
                className="bg-blue-600 px-4 py-2 rounded-full text-white"
                whileHover={{ scale: 1.1 }}
              >
                WhatsApp
              </motion.span>
              <motion.span 
                className="bg-blue-600 px-4 py-2 rounded-full text-white"
                whileHover={{ scale: 1.1 }}
              >
                Telegram
              </motion.span>
              <motion.span 
                className="bg-blue-600 px-4 py-2 rounded-full text-white"
                whileHover={{ scale: 1.1 }}
              >
                Gemini
              </motion.span>
            </div>

            <div className="flex justify-center mt-auto pt-4">
              <motion.a
                href="#"
                className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-400 text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg transition duration-300"
                whileHover={{ scale: 1.08, boxShadow: "0 0 30px rgba(236, 72, 153, 0.6)" }}
                whileTap={{ scale: 0.95 }}
              >
                View Project
              </motion.a>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}