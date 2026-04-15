import Image from "next/image";

import Hero from '@/components/Hero';

import Certifications from '@/components/Certifications'; // [1] Import it

import Projects from '@/components/Projects';

import Footer from '@/components/Footer'; 

export default function Home() {
  return (
    // Fixed the background class to use your theme color
    <main className="min-h-screen bg-[#0a0f1a] overflow-x-hidden">
      
      {/* Navigation */}
      <nav className="p-6 flex justify-between items-center max-w-6xl mx-auto">
        <div className="text-white font-bold text-xl uppercase tracking-widest cursor-pointer">
          FS.
        </div>
        
        <div className="hidden md:flex gap-8 text-gray-400 text-sm font-medium">
          <a href="#" className="hover:text-white transition-colors">About</a>
          <a href="#" className="hover:text-white transition-colors">Experience</a>
          <a href="#" className="hover:text-white transition-colors">Case Studies</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>

        <button className="border border-white/20 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-white hover:text-black transition-all">
          Let's Talk
        </button>
      </nav>

      {/* Hero Section */}
      <Hero />

      <Certifications /> {/* [2] Add it here */}

      <Projects />

      <Footer />

    </main>
  );
}
