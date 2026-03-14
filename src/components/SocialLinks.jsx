import { motion } from 'framer-motion';
import { FaGithub, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa';

const socials = [
  {
    icon: <FaGithub />,
    label: 'GitHub',
    url: 'https://github.com/Balaraju-172',
    gradient: 'from-gray-400 to-gray-200',
    glow: 'rgba(255,255,255,0.3)',
  },
  {
    icon: <FaInstagram />,
    label: 'Instagram',
    url: 'https://instagram.com/techapklab',
    gradient: 'from-pink-500 to-orange-400',
    glow: 'rgba(236,72,153,0.4)',
  },
  {
    icon: <FaLinkedinIn />,
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/bala-raju-m-899843377',
    gradient: 'from-blue-500 to-cyan-400',
    glow: 'rgba(59,130,246,0.4)',
  },
  {
    icon: <FaYoutube />,
    label: 'YouTube',
    url: 'https://www.youtube.com/@TechApkLabs',
    gradient: 'from-red-500 to-red-400',
    glow: 'rgba(239,68,68,0.4)',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  show: { opacity: 1, scale: 1, y: 0 },
};

export default function SocialLinks() {
  return (
    <section id="social" className="relative py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-heading">Connect With Me</h2>
          <div className="w-20 h-1 mx-auto bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" />
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="flex flex-wrap justify-center gap-6"
        >
          {socials.map((social) => (
            <motion.a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              variants={item}
              whileHover={{
                y: -8,
                scale: 1.08,
                boxShadow: `0 0 30px ${social.glow}, 0 0 60px ${social.glow}`,
              }}
              whileTap={{ scale: 0.95 }}
              className="glass-card px-8 py-5 flex items-center gap-4 no-underline group cursor-pointer"
            >
              <span
                className={`text-3xl bg-gradient-to-r ${social.gradient} bg-clip-text transition-transform duration-300 group-hover:scale-110`}
                style={{ WebkitTextFillColor: 'transparent' }}
              >
                {social.icon}
              </span>
              <span className="text-gray-300 font-semibold text-lg group-hover:text-white transition-colors duration-300">
                {social.label}
              </span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
