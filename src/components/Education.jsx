import { motion } from 'framer-motion';
import Section from './ui/Section';
import Card from './ui/Card';

const Education = () => {
  const education = [
    {
      degree: 'M.PHIL - Master of Philosophy in Physical Education',
      institution: 'Tamil Nadu Physical Education and Sports University',
      year: '2008 - 2009',
      description: 'Research: "Kinematic analysis of tennis service among school boys"',
    },
    {
      degree: 'M.P.Ed - Master of Physical Education',
      institution: 'Annamalai University, India',
      year: '2006 - 2008',
      description: 'Research: "Effects of toss accuracy training on service consistency in tennis"',
    },
    {
      degree: 'B.P.E.S - Bachelor of Physical Education',
      institution: 'YMCA Chennai, Madras University',
      year: '2003 - 2006',
      description: 'Comprehensive training in Physical Education and Sports Coaching',
    },
    {
      degree: 'PG Diploma in Yoga',
      institution: 'Tamil Nadu Physical Education and Sports University',
      year: '2008 - 2009',
      description: 'Post Graduate Diploma in Yoga',
    },
    {
      degree: 'AITA Level II (Tennis)',
      institution: 'All India Tennis Federation, Chennai',
      year: '2013',
      description: 'All India Tennis Federation Level II Coaching Certification',
    },
    {
      degree: 'Life Guard Certificate',
      institution: 'UAE',
      year: '2015',
      description: 'Certified Life Guard',
    },
  ];

  return (
    <Section id="education">
      <div className="text-center mb-16">
        <motion.span
          className="text-primary text-sm font-medium"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          ACADEMICS
        </motion.span>
        <motion.h2
          className="text-4xl md:text-5xl font-outfit font-bold mt-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Education & Credentials
        </motion.h2>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent" />

        <div className="space-y-8">
          {education.map((edu, index) => (
            <motion.div
              key={edu.degree}
              className={`relative flex items-center ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Timeline dot */}
              <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-primary -translate-x-1/2 z-10 shadow-[0_0_10px_rgba(0,212,255,0.5)]" />

              {/* Card */}
              <div className={`ml-12 md:ml-0 md:w-[45%] ${index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                <Card>
                  <span className="text-primary text-sm font-medium">{edu.year}</span>
                  <h3 className="text-xl font-outfit font-bold mt-1">{edu.degree}</h3>
                  <p className="text-secondary font-medium mt-1">{edu.institution}</p>
                  <p className="text-text-secondary mt-3 text-sm">{edu.description}</p>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Education;