import ProjectCard from './ProjectCard';

const myProjects = [
  {
    title: "Hospital Management System",
    category: "Technical Product Management",
    challenge: "Digitizing patient records and scheduling to reduce administrative bottlenecks in clinics.",
    execution: "Architected a secure data management system with a focus on privacy and intuitive UI for medical staff.",
    githubUrl: "https://github.com/folushosanni/Hospital-Management-System",
    liveUrl: "" 
  },
  {
    title: "Artisan E-Commerce",
    category: "Product Strategy & UX",
    challenge: "Validating a business model for local creators by building a high-conversion digital shopfront.",
    execution: "Integrated product listing APIs and focused on mobile-first design, achieving 90+ Lighthouse performance scores.",
    githubUrl: "https://github.com/Oraclegods/E-commerce-website-like-Esty",
    liveUrl: "https://artisan-shop.vercel.app"
  },
  {
    title: "Travel Lite",
    category: "Software Development",
    challenge: "Solving the 'over-packing' problem with a lightweight packing assistant for travelers.",
    execution: "Optimized for mobile responsiveness and offline data persistence using local storage to ensure accessibility.",
    githubUrl: "https://github.com/folushosanni/travel-lite",
    liveUrl: "https://travel-lite-app.vercel.app" 
  },
  {
    title: "CSE Motors",
    category: "Backend Architecture",
    challenge: "Building a scalable inventory system with relational data and secure admin routes.",
    execution: "Developed with Node.js and PostgreSQL using the MVC pattern to ensure long-term codebase maintainability.",
    githubUrl: "https://github.com/folushosanni/cse-motors",
    liveUrl: "https://cse-motors.onrender.com"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="w-full max-w-6xl mx-auto px-6 py-24">
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Execution & Impact</h2>
        <div className="h-1 w-20 bg-blue-600 rounded-full mb-6"></div>
        <p className="text-gray-400 max-w-xl text-lg">
          Bridging technical architecture with business goals. 
          View the source code on GitHub or explore the live deployments on Vercel.
        </p>
      </div>

{/* 2. The Grid (Place it here!) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {myProjects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </section>
  );
}