import { motion } from "framer-motion";

export default function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mb-12"
    >
      {eyebrow && (
        <p className="text-teal-400 text-sm font-semibold tracking-widest uppercase mb-2">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-100">{title}</h2>
      {subtitle && <p className="text-slate-400 mt-3 max-w-xl">{subtitle}</p>}
    </motion.div>
  );
}
