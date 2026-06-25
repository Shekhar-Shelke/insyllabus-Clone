import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiMonitor, FiSmartphone, FiCloud, FiCpu, FiShield, FiTrendingUp, FiArrowRight } from "react-icons/fi";
import SectionTitle from "../ui/SectionTitle";
import { SERVICES } from "../../constants";

const iconMap = { FiMonitor, FiSmartphone, FiCloud, FiCpu, FiShield, FiTrendingUp };

const colorMap = {
  blue: "from-blue-500/20 to-blue-600/10 border-blue-500/20 text-blue-400",
  violet: "from-violet-500/20 to-violet-600/10 border-violet-500/20 text-violet-400",
  cyan: "from-cyan-500/20 to-cyan-600/10 border-cyan-500/20 text-cyan-400",
  emerald: "from-emerald-500/20 to-emerald-600/10 border-emerald-500/20 text-emerald-400",
  orange: "from-orange-500/20 to-orange-600/10 border-orange-500/20 text-orange-400",
  pink: "from-pink-500/20 to-pink-600/10 border-pink-500/20 text-pink-400",
};

const iconBg = {
  blue: "bg-blue-500/10 text-blue-400",
  violet: "bg-violet-500/10 text-violet-400",
  cyan: "bg-cyan-500/10 text-cyan-400",
  emerald: "bg-emerald-500/10 text-emerald-400",
  orange: "bg-orange-500/10 text-orange-400",
  pink: "bg-pink-500/10 text-pink-400",
};

export default function ServicesSection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="What We Do"
          title="Services Built for"
          highlight="Modern Businesses"
          desc="End-to-end software development services from strategy to deployment. We cover every layer of your digital stack."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon];
            const colors = colorMap[service.color];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className={`group glass-card p-7 bg-gradient-to-br ${colors} hover:border-opacity-50 transition-all duration-300 cursor-pointer`}
              >
                <div className={`w-12 h-12 rounded-xl ${iconBg[service.color]} flex items-center justify-center mb-5`}>
                  <Icon size={22} />
                </div>
                <h3 className="font-display text-lg font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-5">{service.short}</p>
                <ul className="space-y-1.5 mb-5">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-gray-500">
                      <span className="w-1 h-1 rounded-full bg-gray-500" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/services" className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors group-hover:gap-2">
                  Learn More <FiArrowRight size={12} />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
