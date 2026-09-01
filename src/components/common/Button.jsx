import { motion } from 'framer-motion';

export default function Button({ children, variant = 'primary', href, className = '', icon, onClick, ...props }) {
  const baseStyles = "inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-medium text-sm transition-all duration-300 cursor-pointer select-none active:scale-[0.98]";

  const variants = {
    primary:
      "bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-[#F5F3FF] shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.55)] hover:scale-[1.02] border border-[#A78BFA]/30",
    secondary:
      "bg-[#10101A]/70 text-[#F5F3FF] border border-[#252535] hover:border-[#8B5CF6]/60 hover:shadow-[0_0_20px_rgba(139,92,246,0.2)] hover:bg-[#12121B]"
  };

  const content = (
    <>
      <span>{children}</span>
      {icon && <span className="transition-transform duration-300 group-hover:translate-x-1">{icon}</span>}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={`group ${baseStyles} ${variants[variant]} ${className}`}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <motion.button
      whileHover={{ y: -2 }}
      onClick={onClick}
      className={`group ${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {content}
    </motion.button>
  );
}
