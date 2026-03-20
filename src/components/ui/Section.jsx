import { motion } from 'framer-motion';

const Section = ({ children, id, className = '' }) => {
  return (
    <motion.section
      id={id}
      className={`py-20 px-4 md:px-8 max-w-7xl mx-auto ${className}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
};

export default Section;