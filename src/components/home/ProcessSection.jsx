import { motion } from "framer-motion";
import SectionTitle from "../ui/SectionTitle";
import { PROCESS_STEPS } from "../../constants";

export default function ProcessSection() {
  return (
    <section className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionTitle
          eyebrow="How We Work"
          title="Our Proven"
          highlight="Development Process"
          desc="A transparent, structured approach that keeps you informed and in control at every stage."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
          {PROCESS_STEPS.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass-card p-7 relative group hover:border-blue-500/20 transition-all duration-300"
            >
              <span className="font-display text-5xl font-black text-white/5 group-hover:text-blue-500/10 transition-colors absolute top-6 right-6 leading-none">
                {step.step}
              </span>
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-5">
                <span className="font-mono text-xs font-bold text-blue-400">{step.step}</span>
              </div>
              <h3 className="font-display text-lg font-bold text-white mb-3">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
