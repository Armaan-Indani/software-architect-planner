import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { Check, Star } from 'lucide-react';
import type { Option } from '../core/ArchitectEngine';

interface OptionCardProps {
  option: Option;
  isSelected?: boolean;
  onSelect: () => void;
  disabled?: boolean;
}

export const OptionCard = ({ option, isSelected, onSelect, disabled }: OptionCardProps) => {
  return (
    <motion.div
      layout
      whileHover={!disabled ? { scale: 1.02, y: -2 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      onClick={() => !disabled && onSelect()}
      className={clsx(
        "relative p-6 rounded-xl border transition-all cursor-pointer overflow-hidden",
        "flex flex-col gap-4",
        isSelected 
          ? "bg-primary-500/10 border-primary-500 shadow-[0_0_15px_rgba(14,165,233,0.3)]" 
          : "bg-dark-surface border-dark-border hover:border-slate-500",
        option.isRecommended && !isSelected && "border-amber-500/50 shadow-[0_0_10px_rgba(245,158,11,0.1)]",
        disabled && !isSelected && "opacity-50 grayscale cursor-not-allowed"
      )}
    >
      {option.isRecommended && (
        <div className="absolute top-0 right-0 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-bl-xl flex items-center gap-1">
          <Star size={12} fill="currentColor" />
          Recommended
        </div>
      )}

      <div className="flex justify-between items-start mt-2">
        <h3 className="text-xl font-bold text-slate-100">{option.title}</h3>
        {isSelected && (
          <div className="bg-primary-500 rounded-full p-1 text-white">
            <Check size={16} />
          </div>
        )}
      </div>

      <p className="text-slate-400 text-sm leading-relaxed">
        {option.description}
      </p>

      <div className="mt-4 space-y-3">
        <div className="text-xs">
          <span className="text-emerald-400 font-semibold uppercase tracking-wider block mb-1">Pros</span>
          <ul className="space-y-1">
            {option.pros.map((text, idx) => (
              <li key={idx} className="flex gap-2 text-slate-300">
                <span className="text-slate-500 shrink-0">•</span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="text-xs">
          <span className="text-rose-400 font-semibold uppercase tracking-wider block mb-1">Cons</span>
          <ul className="space-y-1">
            {option.cons.map((text, idx) => (
              <li key={idx} className="flex gap-2 text-slate-300">
                <span className="text-slate-500 shrink-0">•</span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      
      {/* Decorative gradient blob */}
      <div className={clsx(
        "absolute -right-10 -bottom-10 w-32 h-32 rounded-full blur-[50px] transition-opacity",
        isSelected ? "bg-primary-500/20 opacity-100" : "bg-white/5 opacity-0 hover:opacity-100"
      )} />
    </motion.div>
  );
};
