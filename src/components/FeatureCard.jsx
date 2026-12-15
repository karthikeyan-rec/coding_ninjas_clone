import React from 'react';
import { motion } from 'framer-motion';

export function FeatureCard({ icon: Icon, title, description, index = 0, dark = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.2) }}
      className={`group rounded-2xl border p-5 transition-all duration-200 ${
        dark
          ? 'border-white/10 bg-white/5 hover:border-[#F36A21]/50 hover:bg-white/[0.08]'
          : 'border-[#E5E7EB] bg-white hover:-translate-y-0.5 hover:border-[#F36A21]/40 hover:shadow-lg hover:shadow-slate-900/6'
      }`}
    >
      <div
        className={`flex h-11 w-11 items-center justify-center rounded-xl mb-4 transition-colors ${
          dark
            ? 'bg-[#F36A21]/20 text-orange-300 group-hover:bg-[#F36A21] group-hover:text-white'
            : 'bg-[#FFF3EC] text-[#F36A21] group-hover:bg-[#F36A21] group-hover:text-white'
        }`}
      >
        <Icon className="h-5 w-5" strokeWidth={2} />
      </div>
      <h3 className={`text-base font-bold ${dark ? 'text-white' : 'text-[#101828]'}`}>
        {title}
      </h3>
      <p className={`mt-1.5 text-sm leading-relaxed ${dark ? 'text-slate-300' : 'text-[#667085]'}`}>
        {description}
      </p>
    </motion.div>
  );
}
