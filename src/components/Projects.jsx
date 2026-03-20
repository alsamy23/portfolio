import { motion } from 'framer-motion';
import Section from './ui/Section';
import Card from './ui/Card';

const Projects = () => {
  const projects = [
    {
      title: 'PE Department Leadership',
      organization: 'Global English School, Al Ain',
      problem: 'Need for a comprehensive PE curriculum aligned with IGCSE standards and limited inter-school competition experience.',
      solution: 'Designed and implemented a balanced PE curriculum from Grade 1-12, organized intramural games, and led school teams to inter-school tournaments.',
      outcome: 'Successfully coordinated all PE activities, improved student participation, and led teams to compete in multiple inter-school tournaments across basketball, cricket, football, and athletics.',
    },
    {
      title: 'Community School Championship',
      organization: 'Abu Dhabi School Champions',
      problem: 'Building competitive sports program from scratch in a new school environment.',
      solution: 'As PE Department Head, developed comprehensive training programs for multiple sports teams - basketball, football, and athletics.',
      outcome: 'School received "The Best Community School Award" (2019-20), Basketball team reached Semi-Finals in Abu Dhabi School Champions, U-14 Football team reached Semi-Finals in ADIB Football Tournament.',
    },
    {
      title: 'Board Exam Excellence',
      organization: "Shraddha Children's Academy",
      problem: 'Preparing Grade 11 & 12 students for CBSE Physical Education board exams with no prior structured approach.',
      solution: 'Developed comprehensive theory curriculum, effective lesson plans, and systematic assessment methods for grades 1-12.',
      outcome: 'Students secured 93% overall class average in board exams last year.',
    },
    {
      title: 'Inter-school Sports Development',
      organization: 'Al Sadiq Islamic English School, Dubai',
      problem: 'Limited sports participation and no structured intramural program for students.',
      solution: 'Created schemes of work for entire PE department, served as intramural director, coached teams for U10, U14, U17 categories in cricket, basketball, volleyball.',
      outcome: 'Successfully prepared and led teams to participate in various inter-school tournaments.',
    },
  ];

  return (
    <Section id="projects">
      <div className="text-center mb-16">
        <motion.span
          className="text-primary text-sm font-medium"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          PORTFOLIO
        </motion.span>
        <motion.h2
          className="text-4xl md:text-5xl font-outfit font-bold mt-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Key Initiatives
        </motion.h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="h-full">
              <span className="text-xs uppercase tracking-wider text-secondary font-medium">
                {project.organization}
              </span>
              <h3 className="text-xl font-outfit font-bold mt-2 mb-4">{project.title}</h3>

              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-red-400">Challenge</h4>
                  <p className="text-text-secondary text-sm mt-1">{project.problem}</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-green-400">Solution</h4>
                  <p className="text-text-secondary text-sm mt-1">{project.solution}</p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-primary">Result</h4>
                  <p className="text-text-secondary text-sm mt-1">{project.outcome}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Projects;