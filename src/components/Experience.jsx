import { motion } from 'framer-motion';
import Section from './ui/Section';
import Card from './ui/Card';

const Experience = () => {
  const experiences = [
    {
      title: 'PGT Physical Education Teacher',
      organization: "Shraddha Children's Academy (CBSE School)",
      period: 'October 2021 - Present',
      description: 'Teaching Grade 11 and 12 Physical Education theory classes. Preparing students for board exams with 93% overall class average achieved last year.',
      highlights: ['Teaching Grade 11 & 12 Theory', 'Board Exam Preparation (93% average)', 'Lesson Plans for Grade 1-12'],
    },
    {
      title: 'Physical Education Teacher & Department Head',
      organization: 'Global English School, Al Ain (IGCSE, AS & A Level)',
      period: 'August 2018 - June 2020',
      description: 'Led the PE department and coordinated designing, planning and implementation of a balanced curriculum. Organized intramural games and tracked scores.',
      highlights: ['PE Department Head', 'Curriculum Design', 'Intramural Games Coordinator', 'Secondary School Class Teacher', 'Inter-school Tournament Coaching'],
    },
    {
      title: 'Physical Education Teacher',
      organization: 'Al Sadiq Islamic English School, Dubai (Cambridge Curriculum)',
      period: 'January 2016 - July 2018',
      description: 'Developed effective lesson plans for Grade 6 to 11. Prepared Schemes of work for the entire PE Department. Served as intramural director and Class Teacher for Grade 7.',
      highlights: ['Curriculum Development', 'Intramural Director', 'Grade 7 Class Teacher', 'Inter-school Tournament Coaching (U10, U14, U17)'],
    },
    {
      title: 'Yoga Instructor',
      organization: 'Sports Authority of India, Mumbai',
      period: '2011',
      description: 'Planned and instructed yoga classes based on syllabus. Provided training on Practical and Theory. Instructed students on proper poses and breathing techniques.',
      highlights: ['Yoga Instruction', 'Theory & Practical Training', 'Student Assessment', 'Injury Prevention'],
    },
    {
      title: 'Tennis Coach',
      organization: 'Sports Authority of India, Mumbai (Pay and Play Scheme)',
      period: 'August 2009 - March 2014',
      description: 'Coached tennis players at all levels. Conducted individual and group training sessions.',
      highlights: ['Tennis Coaching', 'Individual Training', 'Group Sessions'],
    },
    {
      title: 'Tennis Coach',
      organization: 'Somaiya College of Management and Research Studies, Mumbai',
      period: 'November 2012 - March 2014',
      description: 'Provided tennis coaching to college students as part of their physical education program.',
      highlights: ['College-level Coaching', 'Sports Program Development'],
    },
    {
      title: 'Guest Lecturer',
      organization: 'Sports Authority of India, Mumbai (Health & Fitness Certificate Course)',
      period: '2012',
      description: 'Delivered lectures on health and fitness as part of the NS NIS certification course.',
      highlights: ['Health & Fitness Education', 'Certificate Course Instruction'],
    },
  ];

  return (
    <Section id="experience">
      <div className="text-center mb-16">
        <motion.span
          className="text-primary text-sm font-medium"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          CAREER JOURNEY
        </motion.span>
        <motion.h2
          className="text-4xl md:text-5xl font-outfit font-bold mt-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Work Experience
        </motion.h2>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent" />

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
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
                  <span className="text-primary text-sm font-medium">{exp.period}</span>
                  <h3 className="text-xl font-outfit font-bold mt-1">{exp.title}</h3>
                  <p className="text-secondary font-medium mt-1">{exp.organization}</p>
                  <p className="text-text-secondary mt-4">{exp.description}</p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {exp.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Experience;