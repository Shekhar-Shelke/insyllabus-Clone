import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowLeft } from "react-icons/fi";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <div className="font-display text-[180px] font-black leading-none gradient-text opacity-20 select-none">404</div>
        <h1 className="font-display text-3xl font-bold text-white mt-2 mb-4">Page Not Found</h1>
        <p className="text-gray-400 mb-8 max-w-sm mx-auto">The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className="btn-primary inline-flex">
          <FiArrowLeft /> Back to Home
        </Link>
      </motion.div>
    </section>
  );
}
