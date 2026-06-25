import { motion } from "framer-motion";
import AnimatedCounter from "../ui/AnimatedCounter";
import { STATS } from "../../constants";

export default function StatsSection() {
  return (
    <section className="py-16 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map(({ value, suffix, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center"
            >
              <div className="font-display text-4xl lg:text-5xl font-bold gradient-text">
                <AnimatedCounter target={value} suffix={suffix} />
              </div>
              <p className="mt-2 text-sm text-gray-500">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
