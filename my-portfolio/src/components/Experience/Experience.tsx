export default function Experience() {
  const categories = [
    {
      tier: "Tier 1",
      title: "Business Process Outsourcing Journey",
      companies: [
        {
          logo: "/logos/CNX.png", 
          name: "Concentrix",
          position: "Email/Chat Sale Support Representative",
          duration: "Sep 9, 2024 - May 30, 2025",
          desc: "Provided timely and professional support to customers via email and live chat, assisting with product inquiries, order placement, and payment questions. Guided customers through the purchasing process, promoted relevant products, and resolved issues to ensure a seamless shopping experience. Maintained accurate records of interactions, collaborated with sales and support teams, and consistently met performance and customer satisfaction targets."
        },
        {
          logo: "/logos/IBX.jpeg", 
          name: "Ibex Global Solution",
          position: "Email/Chat Support Representative",
          duration: "Jul 6, 2020 - Dec 30, 2022",
          desc: "Handled customer inquiries and concerns via phone, email, and chat, providing prompt and professional support. Resolved issues efficiently, guided customers through processes, and ensured a positive experience. Maintained accurate records of interactions, collaborated with teams to address complex problems, and contributed to customer satisfaction and loyalty."
        },
        {
          logo: "/logos/TRC.jpg", 
          name: "The Results Companies",
          position: "Technical Support Representative",
          duration: "Jun 1, 2017 - Dec 29, 2017",
          desc: "Provided front-line technical assistance to customers via phone, email, and chat. Diagnosed and resolved software, hardware, and network issues efficiently while maintaining a high level of customer satisfaction. Guided clients through troubleshooting steps, escalated complex problems to appropriate teams, and documented all interactions accurately. Ensured timely resolution of technical concerns and contributed to continuous improvement of support processes."
        },
        {
          logo: "/logos/TRC.jpg", 
          name: "The Results Companies",
          position: "Customer Service Representative",
          duration: "Jun 1, 2017 - Dec 29, 2017",
          desc: "Handled customer inquiries and concerns via phone, email, and chat, providing prompt and professional support. Resolved issues efficiently, guided customers through processes, and ensured a positive experience. Maintained accurate records of interactions, collaborated with teams to address complex problems, and contributed to customer satisfaction and loyalty."
        },
        {
          logo: "/logos/TM.png", 
          name: "Tech Mahindra Global Services",
          position: "Technical Support Representative",
          duration: "Feb 2, 2013 - Jun 15, 2016",
          desc: "Provided remote and on-site support by diagnosing and resolving software and hardware issues, maintaining and repairing IT systems, and delivering prompt, effective solutions to technical problems. Assisted customers with troubleshooting, guided them through complex technical processes, and ensured systems operated efficiently to minimize downtime."
        }
      ]
    },
    {
      tier: "Tier 2",
      title: "Ops & Leadership Evolution in BPO",
      companies: [
        {
          logo: "/logos/IBX.jpeg", 
          name: "Ibex Global Solution",
          position: "Subject Matter Expert",
          duration: "Jan 2, 2023 - Jul 19, 2024",
          desc: "Provided expert guidance and mentorship to team members, serving as the primary resource for complex inquiries and process clarifications. Oversaw daily operations, ensured compliance with quality standards, and supported management in achieving team goals. Led by example to drive efficiency, accuracy, and customer satisfaction. Acted as Subject Matter Expert and interim Supervisor by guiding staff on procedures, troubleshooting, and best practices. Monitored performance metrics, identified areas for improvement, and implemented strategies to optimize workflows and enhance team productivity. Handled escalations and ensured service excellence. Delivered coaching, training, and support to team members while serving as a Subject Matter Expert. Managed daily team operations in a supervisory capacity, resolving escalated issues and fostering a high-performance environment. Ensured consistent adherence to standards and continuous process improvement. Served as a key resource and acting Supervisor, providing expertise in processes and problem resolution. Monitored team performance, implemented improvements, and resolved escalated cases, contributing to higher efficiency, accuracy, and customer satisfaction."
        },
        {
          logo: "/logos/TRC.jpg", 
          name: "The Results Companies",
          position: "Quality Assurance Analyst",
          duration: "Sep3, 2018 - Jun 26, 2020",
          desc: "Monitored and evaluated customer interactions across phone, email, and chat to ensure adherence to company policies, compliance standards, and service quality benchmarks. Conducted detailed call reviews, identified trends and recurring issues, and provided actionable feedback to agents to enhance performance. Collaborated with team leads and management to implement training programs, optimize processes, and improve customer satisfaction. Analyzed metrics and reports to recommend solutions that reduce errors, boost efficiency, and maintain a high standard of service delivery."
        },
        {
          logo: "/logos/TRC.jpg", 
          name: "The Results Companies",
          position: "Fraud Analyst",
          duration: "Jan 1, 2018 - Aug 31, 2018",
          desc: "Monitored and analyzed online transactions to detect and prevent fraudulent activity, protecting both the company and its customers. Investigated suspicious patterns, flagged high-risk accounts, and collaborated with cross-functional teams to resolve fraud cases. Developed and implemented strategies to reduce chargebacks and minimize financial losses, ensuring a secure and trustworthy shopping experience."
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
          desc: "Building scalable web systems and modern UI/UX components using React and Node.js."
        }
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <h2 className="text-slate-500 text-[10px] uppercase tracking-[0.4em] mb-20 font-black text-center">
          Professional Evolution
        </h2>

        {/* The Grid Container */}
        <div className="grid md:grid-cols-3 gap-16 relative items-start">
          
          {/* Subtle connecting lines (Visible only on desktop) */}
          <div className="hidden md:block absolute top-20 left-[33%] w-[1px] h-40 bg-gradient-to-b from-white/10 to-transparent" />
          <div className="hidden md:block absolute top-20 left-[66%] w-[1px] h-40 bg-gradient-to-b from-white/10 to-transparent" />

          {categories.map((cat, index) => (
            <div key={index} className="space-y-12 group flex flex-col items-center">
              
              {/* Tier Header */}
              <div className="text-center h-20 flex flex-col justify-end">
                <span className="text-[10px] font-black text-green-500 uppercase tracking-widest block mb-2">
                  {cat.tier}
                </span>
                <h3 className="text-xl font-bold text-white group-hover:text-green-400 transition-colors duration-300">
                  {cat.title}
                </h3>
              </div>

              {/* Company List within the Tier */}
              <div className="space-y-12 flex flex-col items-center w-full">
                {cat.companies.map((company, i) => (
                  <div key={i} className="relative group/item flex flex-col items-center max-w-[300px] text-center">
                    
                    {/* Dot and Logo Combo */}
                    <div className="flex items-center gap-4 mb-5">
                      {/* Timeline Dot */}
                      <div className="w-2.5 h-2.5 rounded-full border border-slate-700 bg-slate-900 group-hover/item:border-green-500 transition-colors">
                        <div className="w-full h-full rounded-full bg-green-500 scale-0 group-hover/item:scale-50 transition-transform duration-300" />
                      </div>

                      {/* Company Logo Circle */}
                      <div className="w-20 h-20 rounded-full bg-white border border-white/10 overflow-hidden flex items-center justify-center p-1 group-hover/item:border-green-500/50 transition-all shadow-xl relative">
                      <img src={company.logo} alt={company.name} 
                        className="max-w-[80%] max-h-[80%] object-contain grayscale group-hover/item:grayscale-0 transition-all duration-500"onError={(e) => {e.currentTarget.src = `https://ui-avatars.com/api/?name=${company.name}&background=1e293b&color=fff`; }}/>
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

                    {/* Job Description */}
                    <p className="text-[11px] text-slate-500 leading-relaxed mt-4 px-4">
                      {company.desc}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}