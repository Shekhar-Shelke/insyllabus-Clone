import { motion } from "framer-motion";
import { FiTarget, FiEye, FiHeart, FiAward, FiUsers, FiCode } from "react-icons/fi";
import SectionTitle from "../components/ui/SectionTitle";
import AnimatedCounter from "../components/ui/AnimatedCounter";
import TestimonialsSection from "../components/home/TestimonialsSection";
import CTASection from "../components/home/CTASection";

const team = [
  { name: "Vikram Desai", role: "Founder & CEO", avatar: "VD", bio: "15+ years building scalable software. Ex-Google engineer passionate about turning ideas into reality." },
  { name: "Anika Joshi", role: "CTO", avatar: "AJ", bio: "Full-stack architect specializing in distributed systems and cloud-native applications." },
  { name: "Rohan Kulkarni", role: "Head of Design", avatar: "RK", bio: "UI/UX expert with a philosophy that great design is invisible but always felt by users." },
  { name: "Meera Iyer", role: "Lead Engineer", avatar: "MI", bio: "React and Node.js expert, open source contributor, and advocate for clean, maintainable code." },
  { name: "Siddharth More", role: "Mobile Lead", avatar: "SM", bio: "React Native and Flutter specialist who has shipped apps used by millions of users." },
  { name: "Preethi Nair", role: "AI/ML Engineer", avatar: "PN", bio: "Machine learning researcher with expertise in NLP and computer vision systems." },
];

const values = [
  { icon: FiTarget, title: "Precision", desc: "We sweat the details so you don't have to. Every line of code, every pixel, every decision is deliberate." },
  { icon: FiUsers, title: "Partnership", desc: "We treat your project like our own. Your success is our success—we're invested in your outcomes." },
  { icon: FiCode, title: "Craftsmanship", desc: "Clean, maintainable, scalable code isn't optional for us. It's the only way we know how to work." },
  { icon: FiHeart, title: "Passion", desc: "We genuinely love what we do. That passion shows up in the quality and creativity of every project." },
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-widest uppercase mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              About Us
            </span>
            <h1 className="font-display text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              We're a Team of{" "}
              <span className="gradient-text">Builders</span> Who Care
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              Founded in Nagpur in 2016, Insyllabus Softwares started with a simple mission: build software that actually works for the people using it. Eight years and 150+ projects later, that mission hasn't changed.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { v: 150, s: "+", l: "Projects Delivered" },
              { v: 45, s: "+", l: "Team Members" },
              { v: 8, s: "+", l: "Years in Business" },
              { v: 30, s: "+", l: "Countries Served" },
            ].map(({ v, s, l }, i) => (
              <motion.div key={l} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <div className="font-display text-4xl font-bold gradient-text"><AnimatedCounter target={v} suffix={s} /></div>
                <p className="mt-2 text-sm text-gray-500">{l}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass-card p-8">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6">
                <FiTarget size={24} className="text-blue-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white mb-4">Our Mission</h3>
              <p className="text-gray-400 leading-relaxed">
                To empower businesses of all sizes with software that is not just functional, but transformative. We believe great software is the great equalizer—and our mission is to make it accessible.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass-card p-8">
              <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center mb-6">
                <FiEye size={24} className="text-violet-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-gray-400 leading-relaxed">
                To be the most trusted software partner for ambitious companies in India and beyond—a studio known not just for technical excellence, but for the business outcomes we help create.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="Our Values" title="What Drives" highlight="Everything We Do" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card p-7 text-center">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mx-auto mb-5">
                  <Icon size={22} className="text-blue-400" />
                </div>
                <h4 className="font-display font-bold text-white mb-3">{title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle eyebrow="The Team" title="Meet the People" highlight="Behind the Work" desc="Diverse, passionate, and deeply skilled. Our team brings together expertise across every discipline you need." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <motion.div key={member.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -4 }} className="glass-card p-7">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shrink-0">
                    <span className="text-white font-bold">{member.avatar}</span>
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-white">{member.name}</h4>
                    <p className="text-sm text-blue-400">{member.role}</p>
                  </div>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />
      <CTASection />
    </>
  );
}
