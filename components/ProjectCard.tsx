import { ExternalLink, ArrowUpRight } from 'lucide-react';

interface ProjectProps {
  title: string;
  category: string;
  challenge: string;
  execution: string;
  githubUrl?: string;
  liveUrl?: string;
}

export default function ProjectCard({ title, category, challenge, execution, githubUrl, liveUrl }: ProjectProps) {
  return (
    <div className="bg-[#111827]/50 border border-white/10 rounded-2xl overflow-hidden hover:border-blue-500/40 transition-all group flex flex-col h-full">
      {/* Visual Header */}
      <div className="h-40 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center p-4">
         <span className="text-gray-500 font-bold text-xl group-hover:scale-105 transition-transform uppercase tracking-widest text-center px-4">
           {title}
         </span>
      </div>

      <div className="p-6 space-y-4 flex-grow">
        <div>
          <span className="text-blue-500 text-xs font-bold uppercase tracking-widest">{category}</span>
          <h3 className="text-xl font-bold text-white mt-1">{title}</h3>
        </div>

        <div>
          <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">The Challenge</h4>
          <p className="text-sm text-gray-400 leading-relaxed mt-1">{challenge}</p>
        </div>

        <div>
          <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Execution</h4>
          <p className="text-sm text-gray-400 leading-relaxed mt-1">{execution}</p>
        </div>
      </div>

      {/* Action Links */}
      <div className="p-6 pt-0 flex gap-6 mt-auto">
        {githubUrl && (
          <a 
            href={githubUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors"
          >
            {/* Standard SVG for GitHub - No Import Required */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
            Repo
          </a>
        )}
        
        {liveUrl && (
          <a 
            href={liveUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors"
          >
            <ExternalLink size={14} /> Live Demo
          </a>
        )}
      </div>
    </div>
  );
}