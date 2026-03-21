import { useState } from 'react';
import { motion } from "framer-motion";

export default function Experience() {
  // State to track which description is expanded
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const categories = [
    {
      tier: "Tier 1",
      title: "Business Process Outsourcing Journey",
      companies: [
        {
          logo: "/logos/CNX.jpg", 
          name: "Concentrix",
          position: "Email/Chat Sale Support Representative",
          duration: "Sep 9, 2024 - May 30, 2025",
          desc: "Provided timely and professional support to customers via email and live chat, assisting with product inquiries, order placement, and payment questions. Guided customers through the purchasing process, promoted relevant products, and resolved issues to ensure a seamless shopping experience."
        },
        {
          logo: "/logos/IBX.webp", 
          name: "Ibex Global Solution",
          position: "Email/Chat Support Representative",
          duration: "Jul 6, 2020 - Dec 30, 2022",
          desc: "Handled customer inquiries and concerns via phone, email, and chat, providing prompt and professional support. Resolved issues efficiently, guided customers through processes, and ensured a positive experience."
        },
        {
          logo: "/logos/TRC.jpg", 
          name: "The Results Companies",
          position: "Technical Support Representative",
          duration: "Jun 1, 2017 - Dec 29, 2017",
          desc: "Provided front-line technical assistance to customers via phone, email, and chat. Diagnosed and resolved software, hardware, and network issues efficiently while maintaining a high level of customer satisfaction."
        },
        {
          logo: "/logos/TM.png", 
          name: "Tech Mahindra Global Services",
          position: "Technical Support Representative",
          duration: "Feb 2, 2013 - Jun 15, 2016",
          desc: "Provided remote and on-site support by diagnosing and resolving software and hardware issues, maintaining and repairing IT systems, and delivering prompt, effective solutions to technical problems."
        }
      ]
    },
    {
      tier: "Tier 2",
      title: "Ops & Leadership Evolution",
      companies: [
        {
          logo: "/logos/IBX.webp", 
          name: "Ibex Global Solution",
          position: "Subject Matter Expert",
          duration: "Jan 2, 2023 - Jul 19, 2024",
          desc: "Provided expert guidance and mentorship to team members, serving as the primary resource for complex inquiries and process clarifications. Managed daily team operations and fostered a high-performance environment."
        },
        {
          logo: "/logos/TRC.jpg", 
          name: "The Results Companies",
          position: "Quality Assurance Analyst",
          duration: "Sep 3, 2018 - Jun 26, 2020",
          desc: "Evaluated customer interactions across phone, email, and chat to ensure adherence to company policies and service quality benchmarks. Conducted detailed call reviews and provided actionable feedback."
        }
      ]
    },
    {
      tier: "WebDev Experience",
      title: "Junior Developer to Full-Stack Innovator",
      companies: [
        {
          logo: "/logos/devlogix.png", 
          name: "DevLogix",
          position: "Full-Stack Developer",
          duration: "2023 - PRESENT",
          desc: "Building scalable web systems and modern UI/UX components using React and Node.js. Bridging complex backend logic with intuitive design."
        }
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 scroll-mt-20 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-slate-500 text-[10px] uppercase tracking-[0.4em] mb-20 font-black text-center"
        >
          Professional Evolution
        </motion.h2>

        {/* The Grid Container */}
        <div className="grid md:grid-cols-3 gap-16 relative items-start">
          
          {/* Subtle connecting lines (Visible only on desktop) */}
          <div className="hidden md:block absolute top-20 left-[33%] w-[1px] h-40 bg-gradient-to-b from-white/10 to-transparent" />
          <div className="hidden md:block absolute top-20 left-[66%] w-[1px] h-40 bg-gradient-to-b from-white/10 to-transparent" />

          {categories.map((cat, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="space-y-12 group flex flex-col items-center"
            >
              
              {/* Tier Header */}
              <div className="text-center h-20 flex flex-col justify-end">
                <span className="text-[10px] font-black text-green-500 uppercase tracking-widest block mb-2">
                  {cat.tier}
                </span>
                <h3 className="text-xl font-bold text-white group-hover:text-green-400 transition-colors duration-300">
                  {cat.title}
                </h3>
              </div>

              {/* Company List */}
              <div className="space-y-12 flex flex-col items-center w-full">
                {cat.companies.map((company, i) => (
                  <div key={i} className="relative group/item flex flex-col items-center max-w-[300px] text-center">
                    
                    <div className="flex items-center gap-4 mb-5">
                      {/* Timeline Dot */}
                      <div className="w-2.5 h-2.5 rounded-full border border-slate-700 bg-slate-900 group-hover/item:border-green-500 transition-colors">
                        <div className="w-full h-full rounded-full bg-green-500 scale-0 group-hover/item:scale-50 transition-transform duration-300" />
                      </div>

                      {/* Logo Circle */}
                      <div className="w-20 h-20 rounded-full bg-white border border-white/10 overflow-hidden flex items-center justify-center p-3 group-hover/item:border-green-500/50 transition-all shadow-xl relative">
                        <img 
                          src={company.logo} 
                          alt={company.name} 
                          className="max-w-full max-h-full object-contain grayscale group-hover/item:grayscale-0 transition-all duration-500"
                          onError={(e) => {
                            e.currentTarget.src = `https://ui-avatars.com/api/?name=${company.name}&background=1e293b&color=fff`; 
                          }}
                        />
                      </div>
                    </div>

                    {/* Position & Info */}
                    <div className="space-y-1">
                      <h4 className="text-sm font-black text-white uppercase tracking-tight leading-tight">
                        {company.position}
                      </h4>
                      <div className="flex items-center justify-center gap-2 text-[10px] font-bold">
                        <span className="text-green-500 uppercase tracking-wider">{company.name}</span>
                        <span className="text-slate-700">|</span>
                        <span className="text-slate-500">{company.duration}</span>
                      </div>
                    </div>

                    {/* Read More Toggle Logic */}
                    <div className="mt-4 px-4">
                      <p className={`text-[11px] text-slate-500 leading-relaxed transition-all duration-300 ${
                        expandedId === `${index}-${i}` ? "" : "line-clamp-2"
                      }`}>
                        {company.desc}
                      </p>
                      
                      {company.desc.length > 100 && (
                        <button 
                          onClick={() => toggleExpand(`${index}-${i}`)}
                          className="text-[10px] font-bold text-green-500 mt-2 uppercase tracking-wider hover:text-white transition-colors"
                        >
                          {expandedId === `${index}-${i}` ? "Show Less" : "Read More"}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}