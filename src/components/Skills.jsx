import { motion } from 'framer-motion';
import Section from './ui/Section';
import Card from './ui/Card';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Sports Coaching',
      skills: ['Tennis', 'Cricket', 'Badminton', 'Volleyball', 'Basketball', 'Football'],
      color: 'from-primary to-cyan-400',
    },
    {
      title: 'Physical Education',
      skills: ['Curriculum Development', 'Lesson Planning', 'Student Assessment', 'Class Management', 'Safety Management', 'Health Education'],
      color: 'from-secondary to-violet-400',
    },
    {
      title: 'Fitness & Wellness',
      skills: ['Yoga Instruction', 'Individual Fitness Training', 'Sports Biomechanics', 'Weight Management', 'Flexibility Training', 'Cardio Conditioning'],
      color: 'from-emerald-400 to-green-400',
    },
    {
      title: 'Professional Skills',
      skills: ['Leadership', 'Team Management', 'Communication', 'Event Coordination', 'Mentoring', 'Record Keeping'],
      color: 'from-amber-400 to-orange-400',
    },
  ];

  return (
    <Section id="skills">
      <div className="text-center mb-16">
        <motion.span
          className="text-primary text-sm font-medium"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          EXPERTISE
        </motion.span>
        <motion.h2
          className="text-4xl md:text-5xl font-outfit font-bold mt-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Skills & Abilities
        </motion.h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {skillCategories.map((category, catIndex) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: catIndex * 0.1 }}
          >
            <Card className="h-full">
              <h3 className={`text-xl font-outfit font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r ${category.color}`}>
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    className="px-4 py-2 rounded-full text-sm border border-border text-text-secondary hover:text-primary hover:border-primary transition-colors cursor-default"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 + skillIndex * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;