import { motion } from "framer-motion";
import { FiMonitor, FiSmartphone, FiCloud, FiCpu, FiShield, FiTrendingUp, FiCheck } from "react-icons/fi";
import SectionTitle from "../components/ui/SectionTitle";
import TechStack from "../components/home/TechStack";
import ProcessSection from "../components/home/ProcessSection";
import CTASection from "../components/home/CTASection";
import { SERVICES } from "../constants";

const iconMap = { FiMonitor, FiSmartphone, FiCloud, FiCpu, FiShield, FiTrendingUp };
const colorMap = {
  blue: { bg: "from-blue-600/10 to-blue-500/5", border: "border-blue-500/20", icon: "bg-blue-500/10 text-blue-400", tag: "text-blue-400" },
  violet: { bg: "from-violet-600/10 to-violet-500/5", border: "border-violet-500/20", icon: "bg-violet-500/10 text-violet-400", tag: "text-violet-400" },
  cyan: { bg: "from-cyan-600/10 to-cyan-500/5", border: "border-cyan-500/20", icon: "bg-cyan-500/10 text-cyan-400", tag: "text-cyan-400" },
  emerald: { bg: "from-emerald-600/10 to-emerald-500/5", border: "border-emerald-500/20", icon: "bg-emerald-500/10 text-emerald-400", tag: "text-emerald-400" },
  orange: { bg: "from-orange-600/10 to-orange-500/5", border: "border-orange-500/20", icon: "bg-orange-500/10 text-orange-400", tag: "text-orange-400" },
  pink: { bg: "from-pink-600/10 to-pink-500/5", border: "border-pink-500/20", icon: "bg-pink-500/10 text-pink-400", tag: "text-pink-400" },
};

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-widest uppercase mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" /> What We Offer
            </span>
            <h1 className="font-display text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Services That <span className="gradient-text">Move Businesses</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto">
              Every service we offer is designed to solve real business problems. We don't just write code—we engineer outcomes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {SERVICES.map((service, i) => {
              const Icon = iconMap[service.icon];
              const c = colorMap[service.color];
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className={`glass-card bg-gradient-to-br ${c.bg} border ${c.border} p-8 lg:p-10`}
                >
                  <div className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${!isEven ? "lg:flex-row-reverse" : ""}`}>
                    <div className={!isEven ? "lg:order-2" : ""}>
                      <div className={`w-14 h-14 rounded-2xl ${c.icon} flex items-center justify-center mb-6`}>
                        <Icon size={26} />
                      </div>
                      <h2 className="font-display text-2xl lg:text-3xl font-bold text-white mb-4">{service.title}</h2>
                      <p className="text-gray-400 leading-relaxed mb-6">{service.desc}</p>
                      <div className="grid grid-cols-2 gap-3">
                        {service.features.map((f) => (
                          <div key={f} className="flex items-center gap-2 text-sm text-gray-300">
                            <FiCheck size={14} className={c.tag} />
                            {f}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className={`${!isEven ? "lg:order-1" : ""} flex items-center justify-center`}>
                      <div className={`w-full h-48 lg:h-56 rounded-2xl bg-gradient-to-br ${c.bg.replace("/10", "/20")} border ${c.border} flex items-center justify-center`}>
                        <Icon size={80} className={`${c.tag} opacity-20`} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <ProcessSection />
      <TechStack />
      <CTASection />
    </>
  );
}
