import { motion } from 'framer-motion';

const Card = ({ children, className = '', hover = true, premium = false }) => {
  const baseClasses = premium ? 'glass-premium' : 'glass';

  return (
    <motion.div
      className={`${baseClasses} rounded-2xl p-6 md:p-8 transition-all duration-300 ${className}`}
      whileHover={hover ? { scale: 1.02, y: -4 } : undefined}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
};

export default Card;