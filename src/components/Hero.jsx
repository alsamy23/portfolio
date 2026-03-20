import { motion } from 'framer-motion';
import Button from './ui/Button';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            className="inline-block text-primary text-sm font-medium mb-4 px-4 py-2 rounded-full border border-primary/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Physical Education Specialist | Tennis Coach | Yoga Instructor
          </motion.span>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-outfit font-extrabold mb-6 leading-tight">
            Lurtha <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Samy</span>
          </h1>

          <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Passionate about transforming lives through sports, fitness, and wellness education.
            With 15+ years of experience coaching tennis, cricket, basketball, volleyball, and more
            across India and UAE.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="#contact" variant="primary">
              Get In Touch
            </Button>
            <Button href="#experience" variant="secondary">
              View Experience
            </Button>
            <Button href="#achievements" variant="ghost">
              Achievements
            </Button>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <svg
            className="w-6 h-6 text-text-secondary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;