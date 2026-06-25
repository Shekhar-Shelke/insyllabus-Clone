import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheck } from "react-icons/fi";

const services = ["Web Development", "Mobile App", "Cloud Solutions", "AI & ML", "Cybersecurity", "Digital Strategy", "Other"];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1500);
  };

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 relative">
        <div className="absolute top-0 left-0 w-80 h-80 bg-blue-600/8 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-widest uppercase mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" /> Get In Touch
            </span>
            <h1 className="font-display text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Let's Start <span className="gradient-text">Something Great</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-xl mx-auto">
              Tell us about your project. We'll get back to you within 24 hours with honest thoughts and a clear next step.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact info */}
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="space-y-6">
              {[
                { icon: FiMail, label: "Email", val: "support@insyllabussoftwares.com", href: "mailto:support@insyllabussoftwares.com" },
                { icon: FiPhone, label: "Phone", val: "+91 77220 35103", href: "tel:+91 7722035103" },
                { icon: FiMapPin, label: "Location", val: "Pune, Maharashtra\nIndia 411039", href: null },
              ].map(({ icon: Icon, label, val, href }) => (
                <div key={label} className="glass-card p-6">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4">
                    <Icon size={18} className="text-blue-400" />
                  </div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">{label}</p>
                  {href ? (
                    <a href={href} className="text-white hover:text-blue-300 transition-colors font-medium">{val}</a>
                  ) : (
                    <p className="text-white font-medium whitespace-pre-line">{val}</p>
                  )}
                </div>
              ))}

              <div className="glass-card p-6">
                <h4 className="font-semibold text-white mb-3">Office Hours</h4>
                <div className="space-y-2 text-sm text-gray-400">
                  <div className="flex justify-between"><span>Friday – wednesday </span><span className="text-gray-300">9 AM – 7 PM IST</span></div>
                  {/* <div className="flex justify-between"><span>Saturday</span><span className="text-gray-300">10 AM – 4 PM IST</span></div> */}
                  <div className="flex justify-between"><span>Sunday</span><span className="text-gray-500">Closed</span></div>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="lg:col-span-2">
              {submitted ? (
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-card p-12 text-center h-full flex flex-col items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6">
                    <FiCheck size={36} className="text-emerald-400" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white mb-3">Message Received!</h3>
                  <p className="text-gray-400 max-w-md">Thanks for reaching out. We'll review your project details and get back to you within 24 hours.</p>
                  <button onClick={() => { setSubmitted(false); setForm({ name:"",email:"",phone:"",company:"",service:"",message:"" }); }} className="mt-8 btn-outline">
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="glass-card p-8 space-y-6">
                  <h3 className="font-display text-xl font-bold text-white mb-2">Project Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {[
                      { name: "name", placeholder: "Your Full Name", type: "text", required: true },
                      { name: "email", placeholder: "Email Address", type: "email", required: true },
                      { name: "phone", placeholder: "Phone Number", type: "tel" },
                      { name: "company", placeholder: "Company / Organisation" },
                    ].map((field) => (
                      <div key={field.name}>
                        <input
                          {...field}
                          value={form[field.name]}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/8 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-blue-500/50 focus:bg-blue-500/5 transition-all"
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/8 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500/50 transition-all appearance-none text-gray-300"
                    >
                      <option value="" className="bg-gray-900">Select a Service</option>
                      {services.map((s) => <option key={s} value={s} className="bg-gray-900">{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      required
                      placeholder="Tell us about your project. What are you building, what's the timeline, what's the budget range?"
                      className="w-full bg-white/5 border border-white/8 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-blue-500/50 focus:bg-blue-500/5 transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full btn-primary justify-center py-4 text-base disabled:opacity-60"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</span>
                    ) : (
                      <span className="flex items-center gap-2"><FiSend /> Send Message</span>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
