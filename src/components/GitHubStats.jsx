import { motion } from 'framer-motion';

const githubUsername = 'Balaraju-172';

const stats = [
  {
    title: 'GitHub Streak',
    url: `https://streak-stats.demolab.com/?user=${githubUsername}&theme=radical&hide_border=true&background=00000000&ring=a855f7&fire=06b6d4&currStreakLabel=a855f7`,
  },
  {
    title: 'GitHub Stats',
    url: `https://github-readme-stats.vercel.app/api?username=${githubUsername}&show_icons=true&theme=radical&hide_border=true&bg_color=00000000&icon_color=a855f7&title_color=a855f7&text_color=94a3b8`,
  },
  {
    title: 'Top Languages',
    url: `https://github-readme-stats.vercel.app/api/top-langs/?username=${githubUsername}&layout=compact&theme=radical&hide_border=true&bg_color=00000000&title_color=a855f7&text_color=94a3b8`,
  },
];

export default function GitHubStats() {
  return (
    <section id="stats" className="relative py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-heading">GitHub Activity</h2>
          <div className="w-20 h-1 mx-auto bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" />
          <p className="text-gray-400 mt-4 text-lg">
            My open source contributions and coding activity
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Streak stats — full width */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 glass-card p-6 flex justify-center animate-float-slow"
          >
            <img
              src={stats[0].url}
              alt={stats[0].title}
              className="max-w-full h-auto"
              loading="lazy"
            />
          </motion.div>

          {/* Stats & Top Langs — side by side */}
          {stats.slice(1).map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
              className="glass-card p-6 flex justify-center animate-float"
              style={{ animationDelay: `${index * 0.5}s` }}
            >
              <img
                src={stat.url}
                alt={stat.title}
                className="max-w-full h-auto"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
