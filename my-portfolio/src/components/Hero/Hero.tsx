export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
      
      {/* --- THE BACKGROUND LAYER --- */}
      <div className="absolute inset-0 -z-10">
        {/* 1. The Blueprint Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        
        {/* 2. Animated Glow Blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] animate-bounce duration-[10s]" />
      </div>

      {/* --- THE CONTENT LAYER --- */}
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Content */}
        <div className="space-y-8 z-10">
          <div className="space-y-2">
            <span className="text-green-500 font-mono text-sm tracking-tighter border border-green-500/30 px-3 py-1 rounded-full bg-green-500/5">
              I am looking for new available opportunities
            </span>
            <h1 className="text-6xl md:text-8xl font-black text-white tracking-tight">
              ROMEL <span className="text-slate-500 text-3xl md:text-5xl block mt-2 font-light">Full-Stack Developer</span>
            </h1>
          </div>

          <p className="text-lg text-slate-400 max-w-lg leading-relaxed">
            Building scalable digital systems with <span className="text-white">Node.js</span> and <span className="text-white">React</span>. 
            I bridge the gap between complex backend logic and intuitive user experiences.
          </p>

          <p className="text-sm text-slate-500">
            With a passion for clean code and efficient solutions, I specialize in crafting seamless web applications that drive results.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <a href="#projects" className="bg-green-600 hover:bg-green-500 text-slate-950 px-8 py-3 rounded-full font-bold transition-all transform hover:-translate-y-1 shadow-lg shadow-green-500/20">
              View Projects
            </a>
            <a href="#contact" className="border border-slate-700 hover:bg-slate-800 text-white px-8 py-3 rounded-full font-bold transition-all">
              Contact Me
            </a>
          </div>
        </div>

        {/* Right Side: Tech Stack Visual */}
        <div className="relative hidden lg:flex justify-center items-center">
          {/* Main Decorative Circle */}
          <div className="w-[450px] h-[450px] rounded-full border border-white/5 flex items-center justify-center relative">
            <div className="w-[300px] h-[300px] rounded-full border border-white/10 animate-[spin_20s_linear_infinite]" />
            
            {/* Centered Floating Image or Icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-48 h-48 bg-slate-900 rounded-2xl border border-white/10 rotate-12 flex items-center justify-center shadow-2xl overflow-hidden group hover:rotate-0 transition-transform duration-500">
                 {/* Replace this with a professional photo or a clean DevLogix Logo */}
                 <img src="/logos/profile.png" alt="DevLogix" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>

            {/* Orbiting Tech Tags */}
            <div className="absolute top-10 right-10 bg-slate-800/80 backdrop-blur-md border border-white/10 p-3 rounded-xl text-xs font-bold text-green-400 shadow-xl animate-bounce">
              Node.js
            </div>
            <div className="absolute bottom-20 left-0 bg-slate-800/80 backdrop-blur-md border border-white/10 p-3 rounded-xl text-xs font-bold text-blue-400 shadow-xl animate-pulse">
              React
            </div>
            <div className="absolute top-1/2 -right-10 bg-slate-800/80 backdrop-blur-md border border-white/10 p-3 rounded-xl text-xs font-bold text-yellow-400 shadow-xl">
              Python
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}