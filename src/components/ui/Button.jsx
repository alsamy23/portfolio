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
  const baseStyles = 'px-6 py-3 rounded-lg font-semibold text-base transition-all duration-300 cursor-pointer';

  const variants = {
    primary: 'bg-primary text-bg hover:shadow-[0_0_30px_rgba(0,212,255,0.5)]',
    secondary: 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-bg',
    ghost: 'bg-transparent text-text hover:text-primary',
  };

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      href={href}
      type={!href ? type : undefined}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className} inline-flex items-center justify-center gap-2`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </Component>
  );
};

export default Button;