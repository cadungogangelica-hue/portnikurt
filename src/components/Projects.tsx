import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Eye } from 'lucide-react';

const projects = [
  {
    title: "ShoeWise AI Web",
    category: "Web Design",
    description: "An innovative e-commerce platform that uses AI to find the perfect footwear fit. Features a smart recommendation engine and a modern design.",
    image: "/src/assets/showise.png",
    tags: ["Figma", "React", "AI Integration", "Tailwind"],
    link: "#",
    github: "#"
  },
  {
    title: "ShoeWise Mobile App",
    category: "Mobile UI/UX",
    description: "The mobile companion for ShoeWise, optimized for on-the-go scanning and smart shoe recommendations with a seamless checkout flow.",
    image: "/src/assets/showise_mobleapp.jpg",
    tags: ["Mobile Design", "Figma", "User Experience"],
    link: "#",
    github: "#"
  },
  {
    title: "CAPS Project",
    category: "UI Design & Frontend",
    description: "A comprehensive management system developed with a focus on high-fidelity UI design and modern frontend implementation for seamless user experiences.",
    image: "/src/assets/caps.png",
    tags: ["Figma", "React", "Tailwind CSS", "UI Design"],
    link: "#",
    github: "#"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">Featured Work</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-xl">
              A selection of projects that showcase my passion for design and technology.
              Each one solved a specific user problem.
            </p>
          </div>
          <motion.button
            whileHover={{ x: 5 }}
            className="text-primary-400 font-semibold flex items-center gap-2 hover:text-primary-300 transition-colors"
          >
            View all projects <ExternalLink size={18} />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group glass-card overflow-hidden"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    href={project.link}
                    className="w-12 h-12 rounded-full bg-white text-primary-950 flex items-center justify-center"
                  >
                    <Eye size={20} />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    href={project.github}
                    className="w-12 h-12 rounded-full bg-slate-800 text-white flex items-center justify-center"
                  >
                    <Github size={20} />
                  </motion.a>
                </div>
              </div>
              
              <div className="p-8">
                <span className="text-xs font-bold text-primary-400 uppercase tracking-widest mb-2 block">
                  {project.category}
                </span>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm mb-6 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold px-2 py-1 rounded bg-white/5 border border-white/10 text-slate-300 uppercase">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
