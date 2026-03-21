import { motion } from "framer-motion";
import { ExternalLink, Github, Code2, Database, Terminal } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "DevLogix Core System",
      category: "Full-Stack / Node.js",
      description: "A scalable internal management system featuring automated workflows and real-time data tracking.",
      tech: ["Node.js", "React", "SQL", "Tailwind"],
      github: "https://github.com/DevLogix-Web13",
      live: "#",
      icon: <Code2 className="text-green-500 w-6 h-6" />
    },
    {
      title: "Python Automation Suite",
      category: "Backend / Python",
      description: "A collection of scripts designed to automate repetitive data entry tasks and streamline digital strategy reports.",
      tech: ["Python", "Pandas", "Automation", "SQL"],
      github: "https://github.com/DevLogix-Web13",
      live: "#",
      icon: <Terminal className="text-green-500 w-6 h-6" />
    },
    {
      title: "Portfolio Evolution",
      category: "Frontend / UI/UX",
      description: "The very site you are looking at. Built with high-performance animations and a mobile-first approach.",
      tech: ["React", "TypeScript", "Framer Motion", "Vite"],
      github: "https://github.com/DevLogix-Web13",
      live: "https://devlogix-codebase.vercel.app",
      icon: <Database className="text-green-500 w-6 h-6" />
    }
  ];

  return (
    <section id="projects" className="py-32 px-6 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center mb-20 text-center">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-green-500 font-mono text-xs tracking-widest uppercase mb-4"
          >
            Selected Works
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black text-white"
          >
            Featured <span className="text-slate-500">Projects</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="bg-slate-900/40 border border-white/5 p-8 rounded-3xl relative overflow-hidden group hover:border-green-500/30 transition-all duration-300"
            >
              {/* Animated Glow Background */}
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-green-500/5 blur-3xl group-hover:bg-green-500/15 transition-all duration-500" />

              <div className="flex justify-between items-start mb-8">
                <div className="p-4 bg-green-500/10 rounded-2xl border border-green-500/20">
                  {project.icon}
                </div>
                <div className="flex gap-4">
                  <a href={project.github} target="_blank" className="text-slate-500 hover:text-white transition-colors bg-white/5 p-2 rounded-lg">
                    <Github size={18} />
                  </a>
                  <a href={project.live} target="_blank" className="text-slate-500 hover:text-white transition-colors bg-white/5 p-2 rounded-lg">
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>

              <div className="space-y-3">
                <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest bg-green-500/5 px-2 py-1 rounded">
                  {project.category}
                </span>
                <h3 className="text-xl font-bold text-white group-hover:text-green-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mt-8">
                {project.tech.map((tag, i) => (
                  <span key={i} className="text-[9px] bg-slate-950 text-slate-400 px-3 py-1 rounded-md border border-white/5 font-mono">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}