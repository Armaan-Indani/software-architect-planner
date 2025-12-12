import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useProjectStore } from '../store/useProjectStore';

export const LandingPage = () => {
  const { prompt, setPrompt, startPlanning } = useProjectStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      startPlanning();
    }
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-900/20 rounded-full blur-[100px] -z-10" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl px-6"
      >
        <div className="flex items-center justify-center gap-2 mb-6">
          <Sparkles className="text-primary-400" size={24} />
          <span className="font-mono text-primary-400 text-sm tracking-widest uppercase">AI Architect</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
          Build your next <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-emerald-400">masterpiece</span>
        </h1>
        
        <p className="text-xl text-slate-400 mb-12 leading-relaxed">
          Describe your dream software project, and I'll act as your senior architect to plan the perfect stack and structure.
        </p>

        <form onSubmit={handleSubmit} className="relative max-w-lg mx-auto w-full">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. A real-time chat app for gamers like Discord"
            className="w-full bg-slate-900/50 border border-slate-700 text-white rounded-2xl py-5 pl-6 pr-16 text-lg focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all placeholder:text-slate-600 shadow-xl backdrop-blur-sm"
          />
          <button
            type="submit"
            disabled={!prompt.trim()}
            className="absolute right-2 top-2 bottom-2 aspect-square bg-primary-600 hover:bg-primary-500 disabled:opacity-50 disabled:hover:bg-primary-600 rounded-xl flex items-center justify-center text-white transition-colors"
          >
            <ArrowRight size={24} />
          </button>
        </form>
      </motion.div>
    </div>
  );
};
