import { motion } from 'framer-motion';
import { HiLocationMarker, HiMail, HiSparkles, HiCode } from 'react-icons/hi';
import { FaUserSecret, FaHandshake } from 'react-icons/fa';
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function AboutSection() {
  const EMAIL_ADDRESS = "balarajumukalla3@gmail.com";
  const badges = [
    { icon: <HiLocationMarker />, label: 'India', color: 'from-green-400 to-emerald-500' },
    { icon: <HiMail />, label: EMAIL_ADDRESS, color: 'from-blue-400 to-cyan-500' },
    { icon: <FaHandshake />, label: 'Open to Collaborate', color: 'from-purple-400 to-pink-500' },
    { icon: <HiSparkles />, label: 'Full Stack Dev', color: 'from-yellow-400 to-orange-500' },
    { icon: <FaUserSecret />, label: 'Vigilante (Secret)', color: 'from-red-400 to-rose-500' },
    { icon: <HiCode />, label: 'Code Alchemist', color: 'from-cyan-400 to-blue-500' },
  ];
  return (
    <section id="about" className="relative py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-heading">About Me</h2>
          <div className="w-20 h-1 mx-auto bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card p-8 md:p-10 mb-10 text-center"
        >
          <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto">
            I'm a passionate <span className="neon-text font-semibold">Full Stack Developer</span> who
            thrives on turning ideas into elegant, scalable web applications. With deep expertise in the
            <span className="neon-text-cyan font-semibold"> MERN stack</span>, I build performant,
            user-focused solutions that blend cutting-edge tech with polished design. When I'm not coding,
            you'll find me exploring new frameworks, contributing to open source, or pushing boundaries
            in the dev community.
          </p>
        </motion.div>

        {/* Floating badges */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="flex flex-wrap justify-center gap-4"
        >
          {badges.map((badge, index) => (
            <motion.div
              key={badge.label}
              variants={item}
              whileHover={{ y: -6, scale: 1.05 }}
              className="glass-card px-5 py-3 flex items-center gap-3 cursor-default"
              style={{
                animation: `float ${4 + index * 0.5}s ease-in-out infinite`,
                animationDelay: `${index * 0.3}s`,
              }}
            >
              <span
                className={`text-lg bg-gradient-to-r ${badge.color} bg-clip-text`}
                style={{ WebkitTextFillColor: 'transparent' }}
              >
                {badge.icon}
              </span>
              <span className="text-sm text-gray-300 font-medium">{badge.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
