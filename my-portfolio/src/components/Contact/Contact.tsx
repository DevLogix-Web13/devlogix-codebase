export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 bg-slate-950/50">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        
        {/* --- LEFT SIDE: THE MESSAGE --- */}
        <div className="space-y-10 z-10 text-center lg:text-left">
          {/* DevLogix Logo - Matching your professional branding */}
          <div className="flex justify-center lg:justify-start">
            <div className="w-24 h-24 bg-white rounded-3xl p-4 shadow-2xl shadow-green-500/10 flex items-center justify-center border border-white/10 group-hover:scale-105 transition-transform duration-300">
              <img 
                src="/logos/devlogix.png" // Make sure this path is correct
                alt="DevLogix" 
                className="w-full h-full object-contain" 
              />
            </div>
          </div>

          <div className="space-y-4">
            <span className="text-green-500 font-mono text-sm tracking-tighter border border-green-500/30 px-3 py-1 rounded-full bg-green-500/5">
              Available for new opportunities
            </span>
            <h2 className="text-5xl md:text-7xl font-black text-white tracking-tight">
              Let's build <span className="text-slate-500">something</span>
            </h2>
          </div>

          <p className="text-lg text-slate-400 max-w-lg leading-relaxed mx-auto lg:mx-0">
            Thank you for taking the time to explore my "Professional Evolution." I'm passionate about bridging backend logic with intuitive UI, and I'd love to discuss how I can bring my <span className="text-white">Full-Stack</span> expertise to your team.
          </p>
          
          <div className="pt-4 flex flex-col items-center lg:items-start gap-3">
             <p className="text-xs text-slate-600 font-mono">Based in: [Antipolo City, Philippines]</p>
             <p className="text-xs text-slate-600 font-mono">Typical Response Time: <span className="text-green-600">&lt; 24 Hours</span></p>
          </div>
        </div>

        {/* --- RIGHT SIDE: THE LIVE FORM --- */}
        <div className="bg-slate-900 border border-white/5 p-10 rounded-3xl shadow-2xl shadow-slate-950/20">
          
          {/* Replace this URL with your unique Formspree Endpoint */}
          <form 
            action="https://formspree.io/f/meervjbg" 
            method="POST" 
            className="space-y-8"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Send Me a Message</h3>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2 relative group">
                <label className="absolute left-4 -top-3 px-2 bg-slate-900 text-xs font-bold text-slate-600 group-focus-within:text-green-500 transition-colors uppercase tracking-widest">
                  First Name
                </label>
                <input 
                  name="firstName" // Essential for Formspree
                  type="text" 
                  required 
                  className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-green-500 transition-colors placeholder:text-slate-700"
                  placeholder="John"
                />
              </div>
              <div className="space-y-2 relative group">
                <label className="absolute left-4 -top-3 px-2 bg-slate-900 text-xs font-bold text-slate-600 group-focus-within:text-green-500 transition-colors uppercase tracking-widest">
                  Last Name
                </label>
                <input 
                  name="lastName" // Essential for Formspree
                  type="text" 
                  className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-green-500 transition-colors placeholder:text-slate-700"
                  placeholder="Doe"
                />
              </div>
            </div>

            <div className="space-y-2 relative group">
              <label className="absolute left-4 -top-3 px-2 bg-slate-900 text-xs font-bold text-slate-600 group-focus-within:text-green-500 transition-colors uppercase tracking-widest">
                Email Address
              </label>
              <input 
                name="email" // Essential for Formspree
                type="email" 
                required 
                className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-green-500 transition-colors placeholder:text-slate-700"
                placeholder="john@example.com"
              />
            </div>

            <div className="space-y-2 relative group">
              <label className="absolute left-4 -top-3 px-2 bg-slate-900 text-xs font-bold text-slate-600 group-focus-within:text-green-500 transition-colors uppercase tracking-widest">
                Message
              </label>
              <textarea 
                name="message" // Essential for Formspree
                required 
                rows={5}
                className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-green-500 transition-colors placeholder:text-slate-700"
                placeholder="Hi Romel, let's discuss your experience with..."
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="w-full bg-green-600 hover:bg-green-500 text-slate-950 font-bold py-5 rounded-xl transition-all transform hover:-translate-y-1 shadow-lg shadow-green-500/20 text-lg uppercase tracking-wider"
            >
              Send Secure Message
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}