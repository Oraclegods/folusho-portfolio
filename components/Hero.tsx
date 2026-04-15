// src/components/Hero.tsx
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative w-full max-w-6xl mx-auto px-6 pt-20 pb-16 flex flex-col md:flex-row items-center gap-12">
      {/* Left Content */}
      <div className="flex-1 space-y-6">
        <div className="inline-block px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-medium">
          ● AVAILABLE FOR NEW OPPORTUNITIES
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
          Folusho Sanni <br />
          <span className="text-gray-400 font-medium">Technical Product Manager</span> <br />
          <span className="text-accentBlue">& Agile Lead</span>
        </h1>
        
        <p className="text-gray-400 text-lg max-w-xl leading-relaxed">
          Bridging the gap between complex software engineering, UX design, and business strategy. 
          Certified Scrum Master translating high-level AI and health-tech architectures into scalable, user-centric products.
        </p>

        <div className="flex flex-wrap gap-4 pt-4">
          <button className="bg-accentBlue hover:bg-blue-700 text-white px-6 py-3 rounded-md font-semibold transition-all">
            View Case Studies →
          </button>
          <button className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-md font-semibold transition-all">
            Download Resume
          </button>
        </div>
      </div>
       
      {/* Right Content (Image) */}
      <div className="relative w-72 h-84 md:w-96 md:h-[450px]">
        {/* The Frame around the image */}
        <div className="absolute inset-0 border-2 border-gray-700 rounded-2xl transform translate-x-4 translate-y-4"></div>
        <div className="relative w-full h-full rounded-2xl overflow-hidden border border-gray-800 bg-gray-900">
          {/* Replace '/profile_image.jpg' with your actual image path later */}
          <div className="w-full h-full flex items-center justify-center text-gray-500">
             <Image 
             src="/images/profile_image.png" // Change this to your actual file name
             alt="Folusho Sanni"
             fill
             priority // This tells Next.js to load this image first
             className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}