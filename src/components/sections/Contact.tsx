"use client";

import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center px-6 py-24"
    >
      <div className="max-w-6xl mx-auto w-full">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-blue-400 dark:text-blue-400 uppercase tracking-widest mb-4">
            CONTACT
          </p>

          <h2 className="text-4xl md:text-6xl font-bold text-[var(--foreground)]">
            Let's Build Something
            <span className="text-blue-500"> Amazing</span>
          </h2>

          <p className="text-[var(--muted-light)] mt-6 text-lg">
            Ready to automate your business? Let's discuss your next AI project.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Contact Info */}
          <motion.div
            whileHover={{ y: -10 }}
            className="glass-morphism rounded-3xl p-10"
          >
            <h3 className="text-3xl font-bold mb-10 text-[var(--foreground)]">
              Contact Information
            </h3>

            <div className="space-y-10">

              <div className="flex items-center gap-5">
                <Mail size={30} className="text-blue-500" />

                <div>
                  <h4 className="font-semibold text-xl text-[var(--foreground)]">
                    Email
                  </h4>

                  <p className="text-[var(--muted-light)]">
                    takinmun@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <Phone size={30} className="text-blue-500" />

                <div>
                  <h4 className="font-semibold text-xl text-[var(--foreground)]">
                    Phone
                  </h4>

                  <p className="text-[var(--muted-light)]">
                    +8801633299057
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            whileHover={{ y: -10 }}
            className="glass-morphism rounded-3xl p-10"
          >
            <h3 className="text-3xl font-bold mb-10 text-[var(--foreground)]">
              Social Links
            </h3>

            <div className="flex justify-center gap-8 text-5xl">

              <a
                href="https://facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebook className="text-blue-500 hover:scale-125 transition duration-300" />
              </a>

              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram className="text-pink-500 hover:scale-125 transition duration-300" />
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin className="text-sky-400 hover:scale-125 transition duration-300" />
              </a>

              <a
                href="https://wa.me/8801633299057"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp className="text-green-500 hover:scale-125 transition duration-300" />
              </a>

            </div>

            <p className="text-center text-[var(--muted-light)] mt-10">
              Connect with me on social media.
            </p>

          </motion.div>

        </div>
      </div>
    </section>
  );
}