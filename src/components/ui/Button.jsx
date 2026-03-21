import { motion } from 'framer-motion';

const Button = ({
  children,
  variant = 'primary',
  className = '',
  href,
  onClick,
  type = 'button',
  disabled = false
}) => {
  const baseStyles = 'px-7 py-3 md:px-8 md:py-3.5 rounded-xl font-semibold text-sm md:text-base transition-all duration-300 cursor-pointer uppercase tracking-wide';

  const variants = {
    primary: 'bg-gradient-to-r from-primary to-cyan-400 text-bg hover:shadow-[0_0_40px_rgba(0,212,255,0.6)] hover:from-cyan-300 hover:to-primary font-bold',
    secondary: 'bg-transparent border-2 border-primary text-primary hover:bg-primary/10 hover:border-cyan-300 hover:text-cyan-300 backdrop-blur-sm',
    ghost: 'bg-transparent text-text-secondary hover:text-primary font-medium border border-transparent hover:border-primary/30 hover:bg-primary/5',
  };

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      href={href}
      type={!href ? type : undefined}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className} inline-flex items-center justify-center gap-2 relative group`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
      {variant === 'primary' && (
        <motion.div
          className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
          style={{
            background: 'radial-gradient(circle, rgba(0,212,255,0.1) 0%, transparent 70%)',
          }}
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
        />
      )}
    </Component>
  );
};

export default Button;