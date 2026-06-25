import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiExternalLink } from "react-icons/fi";
import SectionTitle from "../ui/SectionTitle";
import { PORTFOLIO } from "../../constants";

export default function PortfolioPreview() {
  const featured = PORTFOLIO.slice(0, 3);
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="text-left">
            <SectionTitle
              eyebrow="Our Work"
              title="Featured"
              highlight="Projects"
              desc="A selection of recent work we're proud of."
              center={false}
            />
          </div>
          <Link to="/portfolio" className="btn-outline shrink-0 self-start md:self-auto">
            All Projects <FiArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {featured.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              whileHover={{ y: -6 }}
              className="group glass-card overflow-hidden cursor-pointer"
            >
              <div className={`h-44 bg-gradient-to-br ${project.color} relative flex items-center justify-center`}>
                <div className="text-white/20 text-7xl font-display font-black">{project.id}</div>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                    <FiExternalLink size={14} className="text-white" />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className="px-2.5 py-1 rounded-full bg-black/40 text-white text-xs font-medium">{project.category}</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-display font-bold text-white text-lg group-hover:text-blue-300 transition-colors">{project.title}</h3>
                  <span className="text-xs text-gray-500 shrink-0 mt-1">{project.year}</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 rounded-lg bg-white/5 text-gray-400 text-xs">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
