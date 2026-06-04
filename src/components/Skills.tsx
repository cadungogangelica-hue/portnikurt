import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Code2, Database, Terminal, Smartphone, Layout } from 'lucide-react';

const skillCategories = [
  {
    title: "UI/UX Design",
    icon: Palette,
    skills: ["Figma", "Adobe XD", "Design Systems", "Prototyping", "User Research", "Wireframing"]
  },
  {
    title: "Frontend Dev",
    icon: Code2,
    skills: ["React.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Next.js", "HTML5/CSS3"]
  },
  {
    title: "IT Foundations",
    icon: Database,
    skills: ["SQL", "Networking", "System Analysis", "Cloud Basics", "Data Structures", "Git/GitHub"]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">Expertise & Skills</h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Combining technical IT knowledge with a creative design eye to build
            comprehensive digital products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary-600/10 dark:bg-primary-600/20 flex items-center justify-center mb-6 text-primary-600 dark:text-primary-400 group-hover:scale-110 transition-transform">
                <category.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span 
                    key={skill}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating tech icons animation background */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 -z-10 opacity-10">
           <Terminal size={400} className="text-primary-500 blur-3xl" />
        </div>
      </div>
    </section>
  );
};

export default Skills;
