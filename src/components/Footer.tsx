import React from 'react';
import { Layout } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-12 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-white/10 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
              <Layout className="text-white w-5 h-5" />
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              Portfolio<span className="text-primary-500">.</span>
            </span>
          </div>

          <p className="text-slate-600 dark:text-slate-500 text-sm">
            © {new Date().getFullYear()} Designed & Built by Kurt. All rights reserved.
          </p>

          <div className="flex gap-6">
            <a href="#" className="text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-white transition-colors text-sm font-medium">Twitter</a>
            <a href="#" className="text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-white transition-colors text-sm font-medium">LinkedIn</a>
            <a href="#" className="text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-white transition-colors text-sm font-medium">Dribbble</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
