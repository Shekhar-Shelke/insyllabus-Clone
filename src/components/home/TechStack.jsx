import { motion } from "framer-motion";
import SectionTitle from "../ui/SectionTitle";
import { TECHNOLOGIES } from "../../constants";

const categoryColors = {
  Frontend: "text-blue-400 bg-blue-400/10",
  Language: "text-violet-400 bg-violet-400/10",
  Backend: "text-emerald-400 bg-emerald-400/10",
  Database: "text-orange-400 bg-orange-400/10",
  Cloud: "text-cyan-400 bg-cyan-400/10",
  DevOps: "text-yellow-400 bg-yellow-400/10",
  API: "text-pink-400 bg-pink-400/10",
  Mobile: "text-indigo-400 bg-indigo-400/10",
  "AI/ML": "text-red-400 bg-red-400/10",
};

export default function TechStack() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Tech Stack"
          title="Technologies We"
          highlight="Master"
          desc="We stay on the cutting edge, using proven technologies that give your product the best foundation."
        />
        <div className="flex flex-wrap justify-center gap-3 mt-4">
          {TECHNOLOGIES.map((tech, i) => {
            const cls = categoryColors[tech.category] || "text-gray-400 bg-gray-400/10";
            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ scale: 1.05, y: -2 }}
                className="glass-card px-5 py-3 flex items-center gap-3 cursor-default"
              >
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${cls}`}>{tech.category}</span>
                <span className="text-white font-medium text-sm">{tech.name}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
