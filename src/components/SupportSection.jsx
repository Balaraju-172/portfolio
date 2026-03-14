import { motion } from 'framer-motion';
import { SiBuymeacoffee } from 'react-icons/si';
import { HiHeart } from 'react-icons/hi';

export default function SupportSection() {
  return (
    <section id="support" className="relative py-24 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-heading">Support My Work</h2>
          <div className="w-20 h-1 mx-auto bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mb-6" />
          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            If you enjoy my work and want to support my open source contributions,
            consider buying me a coffee! Every bit helps fuel late-night coding sessions.
            <span className="inline-block ml-1">☕</span>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="animate-float"
        >
          <motion.a
            href="https://buymeacoffee.com/balaraju"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{
              scale: 1.08,
              boxShadow: '0 0 40px rgba(255,199,0,0.4), 0 0 80px rgba(255,199,0,0.2)',
            }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl text-lg font-bold no-underline transition-all duration-300 animate-pulse-glow cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, #ff813f 0%, #ffc700 100%)',
              color: '#1a1a2e',
              boxShadow: '0 0 20px rgba(255,199,0,0.3), 0 0 40px rgba(255,199,0,0.1)',
            }}
          >
            <SiBuymeacoffee className="text-2xl" />
            Buy Me a Coffee
            <HiHeart className="text-xl animate-pulse" />
          </motion.a>
        </motion.div>

        {/* Floating hearts for flair */}
        <div className="relative h-20 mt-8 flex items-center justify-center gap-6 text-2xl">
          {['💜', '🌟', '✨', '💙', '⚡'].map((emoji, i) => (
            <motion.span
              key={i}
              className="absolute"
              style={{
                left: `${20 + i * 15}%`,
                animation: `drift ${5 + i * 0.7}s ease-in-out infinite`,
                animationDelay: `${i * 0.5}s`,
              }}
              whileHover={{ scale: 1.5 }}
            >
              {emoji}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
