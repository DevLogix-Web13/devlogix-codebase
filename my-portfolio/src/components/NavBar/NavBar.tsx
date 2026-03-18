export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-slate-900/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Logo - Fixed with Flex */}
        <div className="flex items-baseline text-xl font-black text-white tracking-tighter uppercase">
          Dev<span className="text-green-500">Logix</span>
          <span className="ml-1 text-[10px] font-light text-slate-5000 tracking-widest"> Web13</span>
        </div>

        {/* Links */}
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
          <a href="#about" className="hover:text-green-400 transition-colors">About</a>
          <a href="#projects" className="hover:text-green-400 transition-colors">Projects</a>
          <a href="#experience" className="hover:text-green-400 transition-colors">Experience</a>
          <a href="#contact" className="hover:text-green-400 transition-colors">Contact</a>
        </div>

       <a href="/Romel_Resume.pdf" download="Romel_Resume.pdf" className="relative inline-block overflow-hidden px-7 py-2.5 rounded-full bg-white/10 border border-white/20 text-green text-sm font-bold backdrop-blur-md transition-all hover:bg-white hover:text-slate-900 group cursor-pointer">
        <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/40 to-transparent"></span>
  
          <span className="relative flex items-center gap-2">
              Download CV
    
        {/* Download Icon */}
    <svg 
      className="w-4 h-4 transition-transform group-hover:translate-y-1" 
      fill="none" 
      viewBox="0 0 24 24" 
      stroke="currentColor"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
  </span>
</a>
      </div>
    </nav>
  );
}