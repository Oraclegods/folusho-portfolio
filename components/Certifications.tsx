// components/Certifications.tsx
import { ShieldCheck, Layout, Zap, Award, Database, ExternalLink, BarChart3, Code, GraduationCap } from 'lucide-react';

const certs = [
  { name: "Software Development Diploma (BYU-Idaho)", icon: <GraduationCap size={16} /> },
  { name: "Google UX Design Professional", icon: <Layout size={16} /> },
  { name: "Certified Product Manager", icon: <Award size={16} /> },
  { name: "Product Analytics Certified", icon: <BarChart3 size={16} /> },
  { name: "React.js / Next.js Expert", icon: <Code size={16} /> },
  { name: "Certified Scrum Master (CSM)", icon: <ShieldCheck size={16} /> },
  { name: "Agile Product Lifecycle", icon: <Zap size={16} /> },
  { name: "API & Systems Arch.", icon: <Award size={16} /> },
  { name: "Node.js / PostgreSQL", icon: <Database size={16} /> },
];

export default function Certifications() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 py-12 border-t border-white/5">
      <p className="text-center text-gray-500 text-xs uppercase tracking-[0.2em] mb-8 font-semibold">
        Core Expert Tracks & Certifications
      </p>
      
      <div className="flex flex-wrap justify-center gap-3">
        {certs.map((cert, index) => (
          <div 
            key={index}
            className="flex items-center gap-2 bg-[#111827] border border-white/10 px-4 py-2 rounded-full text-gray-300 text-sm hover:border-accentBlue/50 transition-all cursor-default"
          >
            <span className="text-accentBlue">{cert.icon}</span>
            {cert.name}
          </div>
        ))}
      </div>
    </section>
  );
}