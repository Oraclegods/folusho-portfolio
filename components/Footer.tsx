"use client";

import { Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#070b14] border-t border-white/5 pt-20 pb-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          {/* Brand & CTA */}
          <div className="max-w-sm">
            <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Ready to build?</h2>
            <p className="text-gray-400 mb-6">
              Currently open to Technical Product Management and Agile Lead roles. Let's align your engineering team with business goals.
            </p>
            <a 
              href="mailto:folusho.sanni@example.com" 
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-medium transition-all shadow-lg shadow-blue-900/20"
            >
              Get in Touch
            </a>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-12">
            <div>
              <h4 className="text-white font-bold mb-4 uppercase text-[10px] tracking-[0.2em] opacity-50">Navigation</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><a href="#about" className="hover:text-blue-500 transition-colors">About</a></li>
                <li><a href="#projects" className="hover:text-blue-500 transition-colors">Projects</a></li>
                <li><a href="#experience" className="hover:text-blue-500 transition-colors">Experience</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4 uppercase text-[10px] tracking-[0.2em] opacity-50">Social</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li>
                  <a href="https://linkedin.com/in/folushosanni" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-blue-500 transition-colors">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="https://github.com/folushosanni" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-blue-500 transition-colors">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/5 pt-8 gap-4">
          <p className="text-gray-500 text-[10px] uppercase tracking-widest">
            © 2026 Folusho Sanni. Software Development & Product Leadership.
          </p>
          <button 
            onClick={scrollToTop}
            className="group text-gray-400 hover:text-white flex items-center gap-2 text-xs transition-colors"
          >
            Back to top <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}