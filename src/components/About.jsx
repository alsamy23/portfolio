import { motion } from 'framer-motion';
import Section from './ui/Section';
import Card from './ui/Card';

const About = () => {
  const stats = [
    { label: 'Years Experience', value: '15+' },
    { label: 'Students Coached', value: '3000+' },
    { label: 'Schools Worked', value: '5+' },
    { label: 'Championships', value: '6+' },
  ];

  return (
    <Section id="about">
      <div className="text-center mb-16">
        <motion.span
          className="text-primary text-sm font-medium"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          ABOUT ME
        </motion.span>
        <motion.h2
          className="text-4xl md:text-5xl font-outfit font-bold mt-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Professional Summary
        </motion.h2>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-text-secondary text-lg leading-relaxed mb-6">
            A dedicated Physical Education Specialist with over 15 years of experience in developing
            comprehensive fitness programs, coaching athletic teams, and promoting holistic wellness in
            educational settings across India and UAE.
          </p>
          <p className="text-text-secondary text-lg leading-relaxed mb-6">
            My career spans teaching, coaching, and leadership roles in renowned institutions, where I've
            consistently delivered outstanding results - including leading schools to championship titles
            and achieving 93% board exam averages. My expertise spans multiple sports including tennis,
            cricket, badminton, volleyball, basketball, and football.
          </p>
          <p className="text-text-secondary text-lg leading-relaxed">
            I hold advanced degrees including M.PHIL in Physical Education and M.P.Ed from prestigious
            Indian universities, along with AITA Level II certification in tennis and a PG Diploma in Yoga.
            My mission is to instill a lifelong love for physical activity and healthy living in students
            of all ages.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 gap-4"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {stats.map((stat, index) => (
            <Card key={stat.label} className="text-center py-8">
              <motion.div
                className="text-4xl font-outfit font-bold text-primary"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                {stat.value}
              </motion.div>
              <div className="text-text-secondary mt-2">{stat.label}</div>
            </Card>
          ))}
        </motion.div>
      </div>
    </Section>
  );
};

export default About;