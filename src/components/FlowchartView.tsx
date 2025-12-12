import { motion, AnimatePresence } from 'framer-motion';
import { useProjectStore } from '../store/useProjectStore';
import { OptionCard } from './OptionCard';
import { PlanSummary } from './PlanSummary';
import { clsx } from 'clsx';
import { Loader2 } from 'lucide-react';


export const FlowchartView = () => {
  const { nodes, selectOption, isGenerating } = useProjectStore();

  return (
    <div className="max-w-5xl mx-auto py-12 px-4 space-y-16">
      <AnimatePresence mode='popLayout'>
        {nodes.map((node, index) => {

          const isLocked = !!node.selectedOptionId;

          return (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={clsx(
                "relative",
                // Connecting line
                index !== 0 && "before:absolute before:left-1/2 before:-top-16 before:w-0.5 before:h-16 before:bg-gradient-to-b before:from-dark-border before:to-transparent before:-translate-x-1/2"
              )}
            >
              {/* Node Header */}
              <div className="text-center mb-8">
                <span className="inline-block py-1 px-3 rounded-full bg-slate-800 text-xs font-mono text-slate-400 mb-2 border border-slate-700">
                  Step {index + 1}
                </span>
                <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-100 to-slate-400">
                  {node.title}
                </h2>
                {node.description && (
                  <p className="text-slate-400 mt-2 max-w-lg mx-auto">{node.description}</p>
                )}
              </div>

              {/* Options Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {node.options.map((option) => (
                  <OptionCard
                    key={option.id}
                    option={option}
                    isSelected={node.selectedOptionId === option.id}
                    onSelect={() => selectOption(node.id, option.id)}
                    disabled={isLocked && node.selectedOptionId !== option.id}
                  />
                ))}
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>

      {/* Loading State */}
      {isGenerating && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          className="flex flex-col items-center justify-center p-12 text-slate-500"
        >
          <Loader2 className="animate-spin mb-4" size={32} />
          <p className="font-mono text-sm animate-pulse">Consulting Architect Engine...</p>
        </motion.div>
      )}

      {/* Final Plan Summary */}
      {!isGenerating && nodes.length > 0 && nodes[nodes.length - 1].selectedOptionId && (
         <PlanSummary />
      )}
    </div>
  );
};
