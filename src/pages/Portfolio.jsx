import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";
import SectionTitle from "../components/ui/SectionTitle";
import CTASection from "../components/home/CTASection";
import { PORTFOLIO } from "../constants";

const categories = ["All", "FinTech", "Healthcare", "EdTech", "Logistics", "E-Commerce", "GovTech"];

export default function Portfolio() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? PORTFOLIO : PORTFOLIO.filter((p) => p.category === active);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 relative">
        <div className="absolute top-0 right-0 w-80 h-80 bg-violet-600/8 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-widest uppercase mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" /> Our Portfolio
            </span>
            <h1 className="font-display text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Work We're <span className="gradient-text">Proud Of</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-xl mx-auto">
              150+ projects across industries. Here are some we love most.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                active === cat
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                  : "glass-card text-gray-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <section className="pb-24 lg:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="group glass-card overflow-hidden cursor-pointer"
                >
                  <div className={`h-52 bg-gradient-to-br ${project.color} relative flex items-center justify-center`}>
                    <div className="text-white/10 text-8xl font-display font-black">{project.id}</div>
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/5 transition-colors" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <FiExternalLink size={20} className="text-white" />
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                      <span className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm text-white text-xs font-medium">{project.category}</span>
                      <span className="text-white/60 text-xs">{project.year}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display font-bold text-white text-lg mb-2 group-hover:text-blue-300 transition-colors">{project.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">{project.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-2.5 py-1 rounded-lg bg-white/5 text-gray-400 text-xs">{tag}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <CTASection />
    </>
  );
}
