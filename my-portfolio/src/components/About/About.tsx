export default function About() {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
{/* --- THE 6-BOX GRID --- */}
        <div className="grid md:grid-cols-3 gap-6">
          
{/* 1. MY PHOTO */}
    <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl flex flex-col items-center justify-center text-center">
        <div className="w-40 h-40 bg-slate-800 rounded-2xl border-2 border-green-500/30 mb-4 overflow-hidden rotate-3 hover:rotate-0 transition-transform duration-500">
            <div className="w-full h-full flex items-center justify-center text-slate-500 italic text-xs">
                 <img 
                    src="/profile.png" 
                    alt="Romel Montiagodo" 
                    className="w-full h-full object-cover"/>
              </div>
        </div>
            <h3 className="text-lg font-bold text-white uppercase tracking-tight">Romel Montiagodo</h3>
            <p className="text-green-400 text-xs font-bold uppercase tracking-widest mt-1">Full-Stack Developer</p>
    </div>

{/* 2. EDUCATION & CERTIFICATIONS */}
    <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors">
            <h3 className="text-green-500 font-black mb-4 uppercase text-xs tracking-widest">Education</h3>
        <div className="space-y-4">
              <div>
                <p className="text-white font-bold text-sm">Associate in Software Development with Network Administration</p>
                <p className="text-[10px] text-slate-500 uppercase"> Teksquad Institute of Information Technology</p>
              </div>

              <div>
                <p className="text-white font-bold text-sm">Lean Six Sigma Yellow Belt Certification</p>
                <p className="text-[10px] text-slate-500 uppercase"> Credential demonstrates knowledge of Lean methodologies, waste reduction, root cause analysis, and continuous process improvement to enhance operational efficiency and service quality.</p>
              </div>

          <div className="pt-2 border-t border-white/5">
                <p className="text-slate-300 text-xs font-semibold">Digital Marketing & Tech VA Certification</p>
                <p className="text-[10px] text-slate-500 uppercase">Tech Sphere VA</p><br></br>

           <div className="flex flex-wrap justify-center gap-8 opacity-70 hover:opacity-100 transition-opacity">
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white/10 bg-white/5 grayscale hover:grayscale-0 transition-all duration-500 hover:scale-110 hover:border-blue-500/50 shadow-lg">
              <img src="/Teksquad logo.webp" alt="Teksquad Logo" className="w-full h-full object-cover" />
              </div>

              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white/10 bg-white/5 grayscale hover:grayscale-0 transition-all duration-500 hover:scale-110 hover:border-blue-500/50 shadow-lg">
              <img src="/TechSphere.jpg" alt="TechSphere Logo" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
    </div>

{/* 3. WORK & INTERNSHIP */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors">
            <h3 className="text-green-500 font-black mb-4 uppercase text-xs tracking-widest">Experience</h3>
            <div className="space-y-4">
              <div>
                <p className="text-white font-bold text-sm">Web Developer Intern</p>
                <p className="text-[10px] text-slate-500 uppercase"> Teksquad Institute Partnership</p>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                Focused on frontend optimization and API integration using Node.js.
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Applied academic knowledge of Logic Formulation and System Design to real-world technical troubleshooting and software support.
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Assisted in network configuration and office suite management, contributing to a 15% increase in operational efficiency.
              </p>

            </div>
          </div>

          {/* 4. PROFESSIONAL SUMMARY */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl md:col-span-1">
            <h3 className="text-green-500 font-black mb-4 uppercase text-xs tracking-widest">Profile</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Adaptable Junior Full-stack Developer with a background in Software Development and Network Administration. Transitioning from a frontend-focused approach to building robust, end-to-end web applications. Combines technical proficiency in
              <span className="text-white font-semibold"> Node.js, Python, and PHP</span>. with a creative eye for graphic design and a strategic understanding of Lead Generation and Meta Advertising. Dedicated to creating high performing, "beautiful" web solutions that drive real-world business results.
            </p>
          </div>

          {/* 5. TECH STACK & TOOLS */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl">
        <h3 className="text-green-500 font-black mb-6 uppercase text-xs tracking-widest">Main Stack</h3>
  
  <div className="space-y-5">
    {/* React/Vite - 90% */}
    <div className="space-y-2">
      <div className="flex justify-between text-[10px] font-bold text-white uppercase tracking-tighter">
        <span>React / Vite</span>
        <span className="text-green-500">90%</span>
      </div>
      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
        <div className="h-full bg-green-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)]" style={{ width: '90%' }}></div>
      </div>
    </div>

    {/* Node.js - 85% */}
    <div className="space-y-2">
      <div className="flex justify-between text-[10px] font-bold text-white uppercase tracking-tighter">
        <span>Node.js</span>
        <span className="text-green-500">85%</span>
      </div>
      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
        <div className="h-full bg-green-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)]" style={{ width: '85%' }}></div>
      </div>
    </div>

    {/* TypeScript - 75% */}
    <div className="space-y-2">
      <div className="flex justify-between text-[10px] font-bold text-white uppercase tracking-tighter">
        <span>TypeScript</span>
        <span className="text-green-500">75%</span>
      </div>
      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
        <div className="h-full bg-green-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)]" style={{ width: '75%' }}></div>
      </div>
    </div>

    {/* PostgreSQL - 80% */}
    <div className="space-y-2">
      <div className="flex justify-between text-[10px] font-bold text-white uppercase tracking-tighter">
        <span>PostgreSQL</span>
        <span className="text-green-500">80%</span>
      </div>
      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
        <div className="h-full bg-green-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)]" style={{ width: '80%' }}></div>
      </div>
    </div>
  </div>
</div>

{/* 6. TECHNICAL SKILLS */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl">
            <h3 className="text-green-500 font-black mb-4 uppercase text-xs tracking-widest">Expertise</h3>
            <ul className="text-slate-400 text-xs space-y-2">
              <li className="flex items-center gap-2"><div className="w-1 h-1 bg-green-500 rounded-full" /> Web Development: HTML5, CSS3, JavaScript (ES6+), Node.js, Python, PHP</li>
              <li className="flex items-center gap-2"><div className="w-1 h-1 bg-green-500 rounded-full" /> Database Management: RDBMS (SQL), Logic Formulation, Data Entry</li>
              <li className="flex items-center gap-2"><div className="w-1 h-1 bg-green-500 rounded-full" /> Design & UI/UX: Canva, Graphic Design, Responsive Web Layouts,Typography</li>
              <li className="flex items-center gap-2"><div className="w-1 h-1 bg-green-500 rounded-full" /> Digital Marketing: Lead Generation, Meta Ads, Social Media Strategy</li>
              <li className="flex items-center gap-2"><div className="w-1 h-1 bg-green-500 rounded-full" /> Systems & Tools: System Analysis & Design, Git/GitHub, Office Suite Tools</li>
            </ul>
          </div>

        </div>

{/* --- BADGE PHOTO GALLERY --- */}
        <div className="bg-white/5 backdrop-blur-md border border-white/10 p-10 rounded-3xl">
          <h3 className="text-center text-slate-500 text-[10px] uppercase tracking-[0.4em] mb-10 font-black">Official Certifications & Badges</h3>
          <div className="flex flex-wrap justify-center gap-8 opacity-70 hover:opacity-100 transition-opacity">
            
            <div className="w-45 h-45 grayscale hover:grayscale-0 transition-all duration-500 hover:scale-105 shadow-xl shadow-blue-500/5">
               <img src="/1.1.png" alt="Badge 1" className="w-full h-full object-contain" />
              <h1 className="text-center text-slate-500 text-[10px] uppercase tracking-[0.4em] mb-10 font-black">C++ Essential 1</h1>
            </div>
            
            <div className="w-45 h-45 grayscale hover:grayscale-0 transition-all duration-500 hover:scale-105 shadow-xl shadow-blue-500/5">
               <img src="/1.2.png" alt="Badge 2" className="w-full h-full object-contain" />
              <h1 className="text-center text-slate-500 text-[10px] uppercase tracking-[0.4em] mb-10 font-black">JavaScript 2</h1>
            </div>

            <div className="w-45 h-45 grayscale hover:grayscale-0 transition-all duration-500 hover:scale-105 shadow-xl shadow-blue-500/5">
               <img src="/1.3.png" alt="Badge 3" className="w-full h-full object-contain" />
              <h1 className="text-center text-slate-500 text-[10px] uppercase tracking-[0.4em] mb-10 font-black">JavaScript 1</h1>
            </div>

            <div className="w-45 h-45 grayscale hover:grayscale-0 transition-all duration-500 hover:scale-105 shadow-xl shadow-blue-500/5">
               <img src="/1.4.png" alt="Badge 4" className="w-full h-full object-contain" />
              <h1 className="text-center text-slate-500 text-[10px] uppercase tracking-[0.4em] mb-10 font-black">Python 1</h1>
            </div>

            <div className="w-45 h-45 grayscale hover:grayscale-0 transition-all duration-500 hover:scale-105 shadow-xl shadow-blue-500/5">
               <img src="/1.5.png" alt="Badge 5" className="w-full h-full object-contain" />
              <h1 className="text-center text-slate-500 text-[10px] uppercase tracking-[0.4em] mb-10 font-black">Python 2</h1>
            </div>

            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent mb-10" />
            <div className="flex flex-wrap justify-center gap-8">

            <div className="w-45 h-45 grayscale hover:grayscale-0 transition-all duration-500 hover:scale-105 shadow-xl shadow-blue-500/5">
               <img src="/3.3.png" alt="Badge 5" className="w-full h-full object-contain" />
               <h1 className="text-center text-slate-500 text-[10px] uppercase tracking-[0.4em] mb-10 font-black">Introduction to Internet</h1>
            </div>

            <div className="w-45 h-45 grayscale hover:grayscale-0 transition-all duration-500 hover:scale-105 shadow-xl shadow-blue-500/5">
               <img src="/3.1.png" alt="Badge 5" className="w-full h-full object-contain" />
               <h1 className="text-center text-slate-500 text-[10px] uppercase tracking-[0.4em] mb-10 font-black">Introduction to CyberSecurity</h1>
            </div>

            <div className="w-45 h-45 grayscale hover:grayscale-0 transition-all duration-500 hover:scale-105 shadow-xl shadow-blue-500/5">
               <img src="/3.2.png" alt="Badge 5" className="w-full h-full object-contain" />
               <h1 className="text-center text-slate-500 text-[10px] uppercase tracking-[0.4em] mb-10 font-black">NC IV</h1>
            </div>

            <div className="w-45 h-45 grayscale hover:grayscale-0 transition-all duration-500 hover:scale-105 shadow-xl shadow-blue-500/5">
               <img src="/3.4.png" alt="Badge 5" className="w-full h-full object-contain" />
               <h1 className="text-center text-slate-500 text-[10px] uppercase tracking-[0.4em] mb-10 font-black">NC II</h1>
            </div>

            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent mb-10" />
            <div className="flex flex-wrap justify-center gap-8"></div>

            <div className="w-30 h-30 rounded-full overflow-hidden border border-white/100 bg-white/100 grayscale hover:grayscale-0 transition-all duration-500 hover:scale-105 shadow-xl shadow-blue-500/5">
                <img src="/2.1.png" alt="Badge 5" className="w-full h-full object-cover" />
            </div>

            <div className="w-30 h-30 rounded-full overflow-hidden border border-white/100 bg-white/100 grayscale hover:grayscale-0 transition-all duration-500 hover:scale-105 shadow-xl shadow-blue-500/5">
                <img src="/2.2.png" alt="Badge 5" className="w-full h-full object-cover" />
            </div>

            <div className="w-30 h-30 rounded-full overflow-hidden border border-white/100 bg-white/100 grayscale hover:grayscale-0 transition-all duration-500 hover:scale-105 shadow-xl shadow-blue-500/5">
                <img src="/2.3.png" alt="Badge 5" className="w-full h-full object-cover" />
            </div>

            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent mb-10" />
            <div className="flex flex-wrap justify-center gap-8"></div>

            <div className="w-80 h-80 grayscale hover:grayscale-0 transition-all duration-500 hover:scale-105 shadow-xl shadow-blue-500/5">
               <img src="/4.1.png" alt="Badge 5" className="w-full h-full object-contain" />
               <h1 className="text-center text-slate-500 text-[10px] uppercase tracking-[0.4em] mb-10 font-black">Canva</h1>
            </div>

            <div className="w-80 h-80 grayscale hover:grayscale-0 transition-all duration-500 hover:scale-105 shadow-xl shadow-blue-500/5">
               <img src="/4.2.png" alt="Badge 5" className="w-full h-full object-contain" />
               <h1 className="text-center text-slate-500 text-[10px] uppercase tracking-[0.4em] mb-10 font-black">Data Entry</h1>
            </div>

            <div className="w-80 h-80 grayscale hover:grayscale-0 transition-all duration-500 hover:scale-105 shadow-xl shadow-blue-500/5">
               <img src="/4.3.png" alt="Badge 5" className="w-full h-full object-contain" />
               <h1 className="text-center text-slate-500 text-[10px] uppercase tracking-[0.4em] mb-10 font-black">Graphic Design</h1>
            </div>

            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent mb-10" />
            <div className="flex flex-wrap justify-center gap-8"></div>

            <div className="w-80 h-80 grayscale hover:grayscale-0 transition-all duration-500 hover:scale-105 shadow-xl shadow-blue-500/5">
               <img src="/4.4.png" alt="Badge 5" className="w-full h-full object-contain" />
               <h1 className="text-center text-slate-500 text-[10px] uppercase tracking-[0.4em] mb-10 font-black">Lead Generation</h1>
            </div>

            <div className="w-80 h-80 grayscale hover:grayscale-0 transition-all duration-500 hover:scale-105 shadow-xl shadow-blue-500/5">
               <img src="/4.5.png" alt="Badge 5" className="w-full h-full object-contain" />
                <h1 className="text-center text-slate-500 text-[10px] uppercase tracking-[0.4em] mb-10 font-black">Facebook Advertising</h1>
            </div>

            <div className="w-80 h-80 grayscale hover:grayscale-0 transition-all duration-500 hover:scale-105 shadow-xl shadow-blue-500/5">
               <img src="/4.6.png" alt="Badge 5" className="w-full h-full object-contain" />
                <h1 className="text-center text-slate-500 text-[10px] uppercase tracking-[0.4em] mb-10 font-black">Social Media Management</h1>
            </div>
</div>
            
          </div>
        </div>

      </div>
    </section>
  );
}