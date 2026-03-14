import { motion } from 'framer-motion';
import { HiHeart } from 'react-icons/hi';

export default function Footer() {
  return (
    <footer className="relative py-10 px-6">
      {/* Gradient divider */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <p className="text-gray-500 text-sm flex items-center justify-center gap-2">
          Crafted with
          <HiHeart className="text-purple-400 animate-pulse" />
          by
          <span className="neon-text font-semibold">M. Balaraju</span>
        </p>
        <p className="text-gray-600 text-xs mt-2">
          © {new Date().getFullYear()} · All rights reserved
        </p>
      </motion.div>
    </footer>
  );
}
