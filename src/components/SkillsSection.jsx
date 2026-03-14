import { motion } from 'framer-motion';
import {
  FaHtml5, FaCss3Alt, FaJs, FaPython, FaJava, FaReact,
  FaNodeJs, FaBootstrap, FaGitAlt, FaFigma, FaDatabase,
  FaAndroid,
} from 'react-icons/fa';
import {
  SiExpress, SiNextdotjs, SiTailwindcss, SiMongodb,
  SiFirebase, SiMysql, SiPostgresql, SiPostman,
  SiC, SiTypescript,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

const categories = [
  {
    title: 'Languages',
    color: 'from-yellow-400 to-orange-500',
    skills: [
      { icon: <FaHtml5 />, name: 'HTML5', color: '#e34f26' },
      { icon: <FaCss3Alt />, name: 'CSS3', color: '#1572b6' },
      { icon: <FaJs />, name: 'JavaScript', color: '#f7df1e' },
      { icon: <SiTypescript />, name: 'TypeScript', color: '#3178c6' },
      { icon: <FaPython />, name: 'Python', color: '#3776ab' },
      { icon: <SiC />, name: 'C', color: '#a8b9cc' },
      { icon: <FaJava />, name: 'Java', color: '#ed8b00' },
    ],
  },
  {
    title: 'Frameworks & Libraries',
    color: 'from-cyan-400 to-blue-500',
    skills: [
      { icon: <FaReact />, name: 'React.js', color: '#61dafb' },
      { icon: <FaNodeJs />, name: 'Node.js', color: '#339933' },
      { icon: <SiExpress />, name: 'Express', color: '#ffffff' },
      { icon: <SiNextdotjs />, name: 'Next.js', color: '#ffffff' },
      { icon: <SiTailwindcss />, name: 'Tailwind', color: '#06b6d4' },
      { icon: <FaBootstrap />, name: 'Bootstrap', color: '#7952b3' },
    ],
  },
  {
    title: 'Databases',
    color: 'from-green-400 to-emerald-500',
    skills: [
      { icon: <SiMongodb />, name: 'MongoDB', color: '#47a248' },
      { icon: <SiFirebase />, name: 'Firebase', color: '#ffca28' },
      { icon: <SiMysql />, name: 'MySQL', color: '#4479a1' },
      { icon: <SiPostgresql />, name: 'PostgreSQL', color: '#4169e1' },
    ],
  },
  {
    title: 'Tools & Platforms',
    color: 'from-purple-400 to-pink-500',
    skills: [
      { icon: <FaGitAlt />, name: 'Git', color: '#f05032' },
      { icon: <FaFigma />, name: 'Figma', color: '#f24e1e' },
      { icon: <VscVscode />, name: 'VS Code', color: '#007acc' },
      { icon: <SiPostman />, name: 'Postman', color: '#ff6c37' },
      { icon: <FaAndroid />, name: 'Android Studio', color: '#3ddc84' },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const skillVariant = {
  hidden: { opacity: 0, y: 20, scale: 0.9 },
  show: { opacity: 1, y: 0, scale: 1 },
};

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-heading">Tech Arsenal</h2>
          <div className="w-20 h-1 mx-auto bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" />
          <p className="text-gray-400 mt-4 text-lg">
            Technologies I work with on a daily basis
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {categories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="glass-card p-6 md:p-8"
            >
              <h3
                className={`text-xl font-bold mb-6 bg-gradient-to-r ${category.color} bg-clip-text`}
                style={{ WebkitTextFillColor: 'transparent' }}
              >
                {category.title}
              </h3>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="grid grid-cols-3 sm:grid-cols-4 gap-4"
              >
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    variants={skillVariant}
                    whileHover={{
                      y: -8,
                      scale: 1.1,
                      boxShadow: `0 0 20px ${skill.color}40, 0 0 40px ${skill.color}20`,
                    }}
                    className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/[0.03] border border-white/[0.05] cursor-default transition-colors duration-300 hover:bg-white/[0.06]"
                    style={{
                      animation: `drift ${6 + skillIndex * 0.4}s ease-in-out infinite`,
                      animationDelay: `${skillIndex * 0.3}s`,
                    }}
                  >
                    <span
                      className="text-2xl md:text-3xl transition-transform duration-300"
                      style={{ color: skill.color }}
                    >
                      {skill.icon}
                    </span>
                    <span className="text-xs text-gray-400 font-medium text-center">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
