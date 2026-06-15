
"use client";
import { motion } from "framer-motion";

const CLIENTS = ["TATA", "Infosys", "Wipro", "Cognizant", "HCL", "Deloitte", "Accenture"];

export function ClientLogoStrip() {
  return (
    <section className="py-10 border-y border-purple-900/20 bg-[#08081A]">
      <div className="max-w-6xl mx-auto px-4">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-gray-600 mb-8">Our Clients</p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {CLIENTS.map((name, i) => (
            <motion.div key={name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="text-gray-600 hover:text-gray-400 transition-colors duration-300 font-bold text-lg tracking-wide cursor-default">
              {name}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
