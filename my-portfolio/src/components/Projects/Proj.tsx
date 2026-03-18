import { useState, useEffect } from 'react';

// 1. HELPER COMPONENT (Internal Slideshow Logic)
const ProjectImage = ({ images, title }: { images: string[], title: string }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative h-64 overflow-hidden bg-slate-800 cursor-pointer group">
      {images.map((img, i) => (
        <img
          key={img}
          src={img}
          alt={`${title} screenshot ${i}`}
          className={`w-full h-auto absolute top-0 left-0 transition-all duration-[3000ms] ease-in-out 
            ${i === index ? "opacity-100 scale-100" : "opacity-0 scale-110"}
            group-hover:-translate-y-[calc(100%-16rem)]`}
        />
      ))}
      
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
        {images.map((_, i) => (
          <div 
            key={i} 
            className={`w-1 h-1 rounded-full transition-all ${i === index ? "bg-green-500 w-3" : "bg-white/30"}`} 
          />
        ))}
      </div>
    </div>
  );
};

// 2. MAIN COMPONENT
export default function Proj() {
  const [filter, setFilter] = useState('All');

// Add my actual project link here
  const projects = [
    {
      title: "Dental Clinic Management System",
      category: "Web Dev",
      desc: "A full-stack management system with real-time analytics. Designed for high-performance operations.",
      tech: ["React", "Node.js", "SQL"],
      images: ["/5.1.png", "/5.2.png", "/5.3.png", "/5.4.png", "/5.5.png"],
      github: "https://github.com/DevLogix-Web13" 
    },
    {
      title: "eCommerce Platform",
      category: "Web Dev",
      desc: "A modern e-commerce solution with seamless integration and intuitive user experience.",
      tech: ["React", "Node.js", "MongoDB"],
      images: ["/6.1.png", "/6.2.png", "/6.3.png", "/6.4.png", "/6.5.png"],
      github: "https://github.com/DevLogix-Web13"
    },
    {
      title: "Brand Identity Design",
      category: "Design",
      desc: "Comprehensive brand identity development including logo design and visual guidelines.",
      tech: ["Figma", "Adobe Illustrator"],
      images: ["/7.1.png", "/7.2.png", "/7.3.png", "/7.4.png", "/7.5.png"],
      github: "https://github.com/DevLogix-Web13"
    },
    {
      title: "Social Media Marketing Campaign",
      category: "Marketing",
      desc: "Strategic social media campaigns to increase brand awareness and engagement.",
      tech: ["Instagram", "Facebook", "Twitter"],
      images: ["/8.1.png", "/8.2.png", "/8.3.png", "/8.4.png", "/8.5.png"],
      github: "https://github.com/DevLogix-Web13"
    },
    {
      title: "Content Management System",
      category: "Web Dev",
      desc: "A flexible CMS for managing and publishing digital content with an intuitive interface.",
      tech: ["React", "Node.js", "PostgreSQL"],
      images: ["/9.1.png", "/9.2.png", "/9.3.png", "/9.4.png", "/9.5.png"],
      github: "https://github.com/DevLogix-Web13"
    },
    {
      title: "Data Visualization Dashboard",
      category: "Web Dev",
      desc: "Interactive dashboards for visualizing complex data sets with real-time updates.",
      tech: ["React", "D3.js", "Python"],
      images: ["/10.1.png", "/10.2.png", "/10.3.png", "/10.4.png", "/10.5.png"],
      github: "https://github.com/DevLogix-Web13"
    }

  ];

  const categories = ['All', 'Web Dev', 'Marketing', 'Design'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        
        <h2 className="text-slate-500 text-[10px] uppercase tracking-[0.4em] mb-8 font-black text-center">
          Portfolio Gallery
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-black transition-all duration-300 border ${
                filter === cat 
                ? "bg-green-500 text-slate-900 border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.4)]" 
                : "text-slate-400 border-white/10 bg-white/5 hover:border-green-500/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div key={index} className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl overflow-hidden hover:border-green-500/30 transition-all duration-500">
              
              <ProjectImage images={project.images} title={project.title} />

              <div className="p-6 space-y-4">
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold text-white tracking-tight">{project.title}</h3>
                    {/* Category moved here visually in the CSS below */}
                  </div>
                  
                  <span className="text-[9px] text-green-500 font-bold uppercase tracking-[0.2em]">
                    {project.category}
                  </span>

                  {/* GitHub Link */}
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[10px] text-slate-500 hover:text-white flex items-center gap-2 transition-colors w-fit group/link"
                  >
                    <span className="font-black uppercase tracking-widest">View on GitHub</span>
                    <svg className="w-3 h-3 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                </div>
                
                <p className="text-slate-400 text-xs leading-relaxed line-clamp-2">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tech.map(t => (
                    <span key={t} className="text-[9px] font-bold text-slate-300 bg-white/10 px-2 py-1 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}