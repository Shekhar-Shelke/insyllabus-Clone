import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Button({ children, to, href, variant = "primary", size = "md", onClick, className = "", icon }) {
  const base = variant === "primary" ? "btn-primary" : "btn-outline";
  const sizes = { sm: "!py-2 !px-4 text-sm", md: "", lg: "!py-4 !px-8 text-lg" };
  const cls = `${base} ${sizes[size]} ${className}`;

  const content = (
    <motion.span whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} className={cls}>
      {children}
      {icon && <span>{icon}</span>}
    </motion.span>
  );

  if (to) return <Link to={to}>{content}</Link>;
  if (href) return <a href={href} target="_blank" rel="noreferrer">{content}</a>;
  return <button onClick={onClick} type="button">{content}</button>;
}
