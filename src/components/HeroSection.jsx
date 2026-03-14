import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const titles = [
  'Full Stack Developer',
  'MERN Stack Expert',
  'React.js Enthusiast',
  'Open Source Contributor',
];

export default function HeroSection() {
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 overflow-hidden"
    >
      {/* Gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Banner GIF placeholder — animated cosmic rings */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
        className="relative mb-8"
      >
        <div className="animate-spin-slow w-32 h-32 md:w-40 md:h-40 rounded-full border-2 border-dashed border-purple-500/30 flex items-center justify-center">
          <div className="animate-spin-slow w-24 h-24 md:w-32 md:h-32 rounded-full border-2 border-dashed border-blue-500/30 flex items-center justify-center" style={{ animationDirection: 'reverse', animationDuration: '8s' }}>
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-sm flex items-center justify-center text-3xl md:text-4xl">
              🚀
            </div>
          </div>
        </div>
      </motion.div>

      {/* Greeting */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="text-center"
      >
        <p className="text-lg md:text-xl text-gray-400 mb-4 flex items-center justify-center gap-2">
          Hello World
          <img src="../assests/react.svg" height={20} width={20} alt="" />
          <span className="animate-wave text-2xl">👋</span>
        </p>

        <h1
          className="text-4xl sm:text-5xl md:text-7xl font-bold font-[var(--font-display)] mb-4 animate-text-glow"
          style={{
            background: 'linear-gradient(135deg, #ffffff 0%, #a855f7 50%, #3b82f6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          I'm M. Balaraju
        </h1>

        {/* Animated subtitle */}
        <div className="h-10 mb-8 overflow-hidden">
          <motion.p
            key={titleIndex}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -30, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="text-lg md:text-2xl font-light"
            style={{
              background: 'linear-gradient(90deg, #a855f7, #06b6d4)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {titles[titleIndex]}
          </motion.p>
        </div>
      </motion.div>

      {/* Floating profile image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="animate-float relative"
      >
        <div className="relative w-40 h-40 md:w-52 md:h-52 rounded-full animate-pulse-glow">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 opacity-20 blur-xl" />
          <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-purple-500/30 p-1">
            <div className="w-full h-full rounded-full bg-gradient-to-br from-space-800 to-space-700 flex items-center justify-center text-5xl md:text-6xl">
              👨‍💻
            </div>
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 animate-float-slow"
      >
        <div className="w-6 h-10 rounded-full border-2 border-purple-500/40 flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-purple-400"
          />
        </div>
      </motion.div>
    </section>
  );
}
