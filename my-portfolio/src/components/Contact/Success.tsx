import { motion } from "framer-motion";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom"; // Assumes you're using react-router

export default function Success() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-slate-900/50 border border-white/10 p-12 rounded-3xl text-center backdrop-blur-xl"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", damping: 12, delay: 0.2 }}
          className="flex justify-center mb-8"
        >
          <div className="p-4 bg-green-500/10 rounded-full">
            <CheckCircle2 className="text-green-500 w-16 h-16" />
          </div>
        </motion.div>

        <h1 className="text-3xl font-black text-white mb-4">Message Received!</h1>
        <p className="text-slate-400 mb-10 leading-relaxed">
          Thank you for reaching out. I've received your inquiry and will get back to you as soon as possible.
        </p>

        <a 
          href="/" 
          className="inline-flex items-center gap-2 bg-white text-slate-950 px-8 py-4 rounded-xl font-bold hover:bg-green-500 transition-colors group"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          Back to Portfolio
        </a>
      </motion.div>
    </div>
  );
}