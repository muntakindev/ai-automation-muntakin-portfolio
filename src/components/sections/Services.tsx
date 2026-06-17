"use client";

import {
  Bot,
  Workflow,
  BrainCircuit,
  Link2,
  BriefcaseBusiness,
  ShoppingCart,
} from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Bot,
    title: "AI Chatbots",
    features: [
      "Customer Support Bots",
      "Lead Generation Bots",
      "FAQ Assistants",
      "WhatsApp Chatbots",
    ],
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    features: [
      "Email Automation",
      "Task Automation",
      "CRM Workflows",
      "Form Processing",
    ],
  },
  {
    icon: BrainCircuit,
    title: "AI Agents",
    features: [
      "Research Agents",
      "Multi-Step AI Agents",
      "Customer Service Agents",
      "Business AI Systems",
    ],
  },
  {
    icon: Link2,
    title: "API Integrations",
    features: [
      "OpenAI API",
      "Gemini API",
      "Telegram API",
      "Third-Party Integrations",
    ],
  },
  {
    icon: BriefcaseBusiness,
    title: "Business Automation",
    features: [
      "CRM Automation",
      "Lead Management",
      "Appointment Booking",
      "Data Processing",
    ],
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Automation",
    features: [
      "Order Processing",
      "Customer Notifications",
      "Inventory Workflows",
      "AI Product Assistance",
    ],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="min-h-screen flex items-center justify-center px-6 py-24"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-blue-400 dark:text-blue-400 uppercase tracking-widest mb-4">
            Services
          </p>

          <h2 className="text-4xl md:text-6xl font-bold text-[var(--foreground)]">
            What I
            <span className="text-blue-500"> Offer</span>
          </h2>

          <p className="text-[var(--muted-light)] mt-6 max-w-3xl mx-auto text-lg">
            I build intelligent AI systems and automation solutions that help
            businesses save time, reduce costs, and scale faster.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                transition={{ duration: 0.4 }}
                viewport={{ once: true }}
                className="glass-morphism rounded-3xl p-10"
              >
                <Icon
                  className="text-blue-500 mb-6"
                  size={50}
                />

                <h3 className="text-2xl font-bold mb-6 text-[var(--foreground)]">
                  {service.title}
                </h3>

                <ul className="space-y-4">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="text-[var(--muted-light)]"
                    >
                      • {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}