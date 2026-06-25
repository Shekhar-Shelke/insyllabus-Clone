import { motion } from "framer-motion";

export default function SectionTitle({ eyebrow, title, highlight, desc, center = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-12 ${center ? "text-center" : ""}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-blue-500/10 border border-blue-500/20 text-blue-400 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
        {title}{" "}
        {highlight && (
          <span className="gradient-text">{highlight}</span>
        )}
      </h2>
      {desc && (
        <p className={`mt-4 text-gray-400 text-lg leading-relaxed max-w-2xl ${center ? "mx-auto" : ""}`}>
          {desc}
        </p>
      )}
    </motion.div>
  );
}
