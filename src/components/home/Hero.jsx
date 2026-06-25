import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiPlay } from "react-icons/fi";

const floatVariants = (delay = 0) => ({
  animate: { y: [0, -16, 0], transition: { duration: 6, delay, repeat: Infinity, ease: "easeInOut" } }
});

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          variants={floatVariants(0)} animate="animate"
          className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full bg-blue-600/10 blur-[120px]"
        />
        <motion.div
          variants={floatVariants(2)} animate="animate"
          className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] rounded-full bg-violet-600/10 blur-[100px]"
        />
        <motion.div
          variants={floatVariants(4)} animate="animate"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-cyan-600/5 blur-[140px]"
        />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.02%22%3E%3Cpath d=%22M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-100" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-4xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            Premium Software Development Agency
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight"
          >
            We Build Software
            <br />
            <span className="gradient-text">That Scales</span> With
            <br />
            Your Ambitions
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-xl text-gray-400 leading-relaxed max-w-2xl"
          >
            From startups to enterprises, we craft digital products—web apps, mobile platforms, and cloud infrastructure—that are fast, beautiful, and built to last.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <Link to="/contact" className="btn-primary text-base group">
              Start Your Project
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/portfolio" className="btn-outline text-base">
              <FiPlay size={16} />
              View Our Work
            </Link>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-16 flex flex-wrap items-center gap-8"
          >
            {[
              { val: "150+", label: "Projects Delivered" },
              { val: "98%", label: "Client Satisfaction" },
              { val: "8+", label: "Years Experience" },
            ].map(({ val, label }) => (
              <div key={label} className="flex items-center gap-3">
                <span className="font-display text-2xl font-bold gradient-text">{val}</span>
                <span className="text-sm text-gray-500">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Floating code card */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          variants={floatVariants(1)}
          className="hidden xl:block absolute right-0 top-1/2 -translate-y-1/2 glass-card p-6 w-96 shadow-2xl"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-red-500" />
            <span className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="w-3 h-3 rounded-full bg-green-500" />
            <span className="ml-2 text-xs text-gray-500 font-mono">insyllabus.app.jsx</span>
          </div>
          <pre className="text-xs font-mono text-gray-300 leading-relaxed">
            <span className="text-violet-400">const</span>{" "}
            <span className="text-blue-300">buildYourVision</span>{" "}
            <span className="text-gray-400">= async () {"=>"} {"{"}</span>{"\n"}
            {"  "}<span className="text-violet-400">const</span>{" "}
            <span className="text-gray-300">team</span>{" "}
            <span className="text-gray-400">= await</span>{" "}
            <span className="text-emerald-400">insyllabus</span>
            <span className="text-gray-400">();</span>{"\n"}
            {"\n"}
            {"  "}<span className="text-gray-400">return {"{"}</span>{"\n"}
            {"    "}<span className="text-blue-300">quality</span>
            <span className="text-gray-400">:</span>{" "}
            <span className="text-emerald-400">'premium'</span>
            <span className="text-gray-400">,</span>{"\n"}
            {"    "}<span className="text-blue-300">delivery</span>
            <span className="text-gray-400">:</span>{" "}
            <span className="text-emerald-400">'on-time'</span>
            <span className="text-gray-400">,</span>{"\n"}
            {"    "}<span className="text-blue-300">satisfaction</span>
            <span className="text-gray-400">:</span>{" "}
            <span className="text-yellow-400">98</span>
            <span className="text-gray-400">{"}"};</span>{"\n"}
            <span className="text-gray-400">{"}"}</span>
          </pre>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-0.5 h-8 bg-gradient-to-b from-gray-500 to-transparent rounded-full"
        />
      </motion.div>
    </section>
  );
}
