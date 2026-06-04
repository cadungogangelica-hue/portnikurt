import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Figma } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-primary-500/30 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
      <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-500/30 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-500/30 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        {/* Profile Image - Circle & Centered */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mb-10"
        >
          <div className="relative w-48 h-48 md:w-56 md:h-56">
            {/* Animated Outer Ring */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary-500 via-indigo-500 to-purple-500 rounded-full opacity-30 blur-xl animate-pulse" />
            
            {/* Image Container */}
            <div className="relative w-full h-full rounded-full border-4 border-white/10 overflow-hidden shadow-2xl z-10">
              <img 
                src="/src/assets/profile.jpg" 
                alt="Profile" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800";
                }}
              />
            </div>

            {/* Centered Badges relative to the circle */}
            <motion.div 
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-2 -right-8 glass-card p-3 rounded-2xl flex items-center gap-2 z-20 shadow-xl"
            >
              <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
                <Figma className="text-white w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold text-slate-400 uppercase leading-none">Design</p>
                <p className="text-xs font-bold">Expert</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-2 -left-8 glass-card p-3 rounded-2xl flex items-center gap-2 z-20 shadow-xl"
            >
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                <span className="text-[10px] font-bold text-white">IT</span>
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold text-slate-400 uppercase leading-none">Student</p>
                <p className="text-xs font-bold">IT Specialist</p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-3xl"
        >
          <span className="inline-block py-1.5 px-4 rounded-full bg-primary-500/10 text-primary-400 text-sm font-semibold mb-6 border border-primary-500/20">
            Available for new projects
          </span>
          <h1 className="text-5xl md:text-8xl font-black leading-none mb-6 tracking-tight text-slate-900 dark:text-white">
            I'm <span className="text-gradient">Kurt</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            IT Student & UI/UX Designer based in Panabo City. Crafting intuitive digital experiences where code meets creativity. 
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-10 py-4 rounded-2xl bg-primary-600 text-white font-bold flex items-center justify-center gap-2 hover:bg-primary-700 transition-all shadow-xl shadow-primary-500/25"
            >
              View Projects <ArrowRight size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-10 py-4 rounded-2xl glass text-white font-bold flex items-center justify-center gap-2 hover:bg-white/10 transition-all"
            >
              Resume <Download size={20} />
            </motion.button>
          </div>

          <div className="flex flex-col items-center gap-4">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-[0.3em]">Let's Connect</span>
            <div className="flex gap-6">
              {[
                { icon: Github, href: "#" },
                { icon: Linkedin, href: "#" },
                { icon: Figma, href: "#" }
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ y: -5, color: '#7389f1' }}
                  className="text-slate-400 transition-colors p-2"
                >
                  <social.icon size={28} />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
