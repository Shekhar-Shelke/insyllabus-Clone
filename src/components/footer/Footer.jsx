import { Link } from "react-router-dom";
import { FiMail, FiPhone, FiMapPin, FiTwitter, FiLinkedin, FiGithub, FiInstagram } from "react-icons/fi";

const footerLinks = {
  Company: [
    { label: "About Us", to: "/about" },
    { label: "Our Team", to: "/about" },
    { label: "Careers", to: "/contact" },
    { label: "Blog", to: "/" },
  ],
  Services: [
    { label: "Web Development", to: "/services" },
    { label: "Mobile Apps", to: "/services" },
    { label: "Cloud Solutions", to: "/services" },
    { label: "AI & ML", to: "/services" },
  ],
  Work: [
    { label: "Portfolio", to: "/portfolio" },
    { label: "Case Studies", to: "/portfolio" },
    { label: "Testimonials", to: "/about" },
    { label: "Technologies", to: "/services" },
  ],
};

const socials = [
  { icon: FiTwitter, href: "#", label: "Twitter" },
  { icon: FiLinkedin, href: "#", label: "LinkedIn" },
  { icon: FiGithub, href: "#", label: "GitHub" },
  { icon: FiInstagram, href: "#", label: "Instagram" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-[#070b14]">
      {/* CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-px">
        <div className="my-16 rounded-2xl bg-gradient-to-r from-blue-600/20 via-violet-600/20 to-blue-600/20 border border-blue-500/20 p-10 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-30" />
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-white relative z-10">
            Ready to build something <span className="gradient-text">extraordinary?</span>
          </h3>
          <p className="mt-3 text-gray-400 relative z-10">Let's turn your idea into reality. Our team is ready.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center relative z-10">
            <Link to="/contact" className="btn-primary">Start Your Project</Link>
            <Link to="/portfolio" className="btn-outline">View Our Work</Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">IS</span>
              </div>
              <span className="font-display font-bold text-xl text-white">Insyllabus</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              Premium software development agency crafting digital products that scale, perform, and delight.
            </p>
            <div className="space-y-3 text-sm text-gray-400">
              <a href="mailto:hello@insyllabussoftware.com" className="flex items-center gap-3 hover:text-white transition-colors">
                <FiMail size={14} className="text-blue-400 shrink-0" />support@insyllabussoftwares.com
              </a>
              <a href="tel:+919876543210" className="flex items-center gap-3 hover:text-white transition-colors">
                <FiPhone size={14} className="text-blue-400 shrink-0" /> +91 77220 35103
              </a>
              <div className="flex items-start gap-3">
                <FiMapPin size={14} className="text-blue-400 shrink-0 mt-0.5" />
                <span>Pune, Maharashtra, India</span>
              </div>
            </div>
            <div className="flex items-center gap-3 mt-6">
              {socials.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-blue-600/20 border border-white/5 hover:border-blue-500/30 flex items-center justify-center text-gray-400 hover:text-white transition-all">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-white text-sm mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map(({ label, to }) => (
                  <li key={label}>
                    <Link to={to} className="text-sm text-gray-400 hover:text-white transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Insyllabus Softwares. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
