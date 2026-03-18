export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-16">
          <h2 className="text-slate-500 text-[10px] uppercase tracking-[0.4em] font-black whitespace-nowrap">
            Get In Touch
          </h2>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent" />
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          
          {/* Left Side: Text & Socials */}
          <div className="space-y-8">
            <h3 className="text-4xl font-bold text-white leading-tight">
              Let's build something <span className="text-green-500 text-shadow-glow">extraordinary</span> together.
            </h3>
            <p className="text-slate-400 leading-relaxed">
              I'm currently looking for new opportunities as a Junior Full-Stack Developer. 
              Whether you have a question or just want to say hi, I’ll try my best to get back to you!
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-white/5 group-hover:border-green-500 transition-colors">
                   <span className="text-green-500 text-sm">@</span>
                </div>
                <span className="text-slate-300 font-medium">romelmontiagodo68@gmail.com</span>
              </div>
              
              <div className="flex gap-4 pt-4">
                <a href="https://github.com/DevLogix-Web13" target="_blank" className="px-4 py-2 bg-white/5 border border-white/10 rounded-md text-slate-300 text-sm hover:text-green-400 hover:border-green-500/50 transition-all">GitHub</a>
                <a href="#" className="px-4 py-2 bg-white/5 border border-white/10 rounded-md text-slate-300 text-sm hover:text-green-400 hover:border-green-500/50 transition-all">LinkedIn</a>
                <a href="#" className="px-4 py-2 bg-white/5 border border-white/10 rounded-md text-slate-300 text-sm hover:text-green-400 hover:border-green-500/50 transition-all">Facebook</a>
                <a href="#" className="px-4 py-2 bg-white/5 border border-white/10 rounded-md text-slate-300 text-sm hover:text-green-400 hover:border-green-500/50 transition-all">Tiktok</a>
                <a href="#" className="px-4 py-2 bg-white/5 border border-white/10 rounded-md text-slate-300 text-sm hover:text-green-400 hover:border-green-500/50 transition-all">Instagram</a>
              </div>
            </div>
          </div>

          {/* Right Side: Simple Contact Form */}
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input 
                type="text" 
                placeholder="Name" 
                className="bg-white/5 border border-white/10 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-green-500 transition-colors"
              />
              <input 
                type="email" 
                placeholder="Email" 
                className="bg-white/5 border border-white/10 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-green-500 transition-colors"
              />
            </div>
            <textarea 
              placeholder="Message" 
              rows={5}
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-green-500 transition-colors"
            />
            <button 
              type="submit"
              className="w-full bg-green-600 hover:bg-green-500 text-slate-900 font-bold py-3 rounded-lg transition-all transform active:scale-95"
            >
              Send Message
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}