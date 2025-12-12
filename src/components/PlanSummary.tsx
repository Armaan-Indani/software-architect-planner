import { motion } from 'framer-motion';
import { useProjectStore } from '../store/useProjectStore';
import { CheckCircle, Download, Code, Loader2 } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { useRef, useState } from 'react';

export const PlanSummary = () => {
  const { nodes, prompt } = useProjectStore();
  const summaryRef = useRef<HTMLDivElement>(null);
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  const selections = nodes
    .filter(n => n.selectedOptionId)
    .map(n => ({
      category: n.title,
      choice: n.options.find(o => o.id === n.selectedOptionId)!
    }));

  const handleExportPdf = async () => {
    if (!summaryRef.current) return;
    setIsExportingPdf(true);
    
    try {
      // Small delay to ensure render
      await new Promise(r => setTimeout(r, 100));
      
      const canvas = await html2canvas(summaryRef.current, {
        backgroundColor: '#1e293b', // Match bg-dark-surface
        scale: 2
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });
      
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save('architect-plan.pdf');
    } catch (err) {
      console.error('Failed to export PDF', err);
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handleGenerateScaffold = () => {
    // Generate a JSON file representing the plan
    const planData = {
      projectName: "Architect Plan",
      prompt,
      timestamp: new Date().toISOString(),
      architecture: selections.map(s => ({
        decision: s.category,
        selection: s.choice.title,
        rationale: s.choice.description
      }))
    };

    const blob = new Blob([JSON.stringify(planData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'project-scaffold.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      ref={summaryRef}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-4xl mx-auto mt-16 p-8 bg-dark-surface rounded-2xl border border-dark-border"
    >
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-emerald-500/10 rounded-full text-emerald-500">
          <CheckCircle size={32} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">Project Blueprint Ready</h2>
          <p className="text-slate-400">Based on your requirement: "{prompt}"</p>
        </div>
      </div>

      <div className="space-y-6 mb-8">
        {selections.map((item, idx) => (
          <div key={idx} className="flex gap-4 p-4 rounded-xl bg-slate-900/50 border border-slate-800">
            <div className="flex-1">
              <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">{item.category}</span>
              <div className="text-lg font-semibold text-slate-200">{item.choice.title}</div>
            </div>
            <div className="flex-1 border-l border-slate-700 pl-4 flex flex-col justify-center">
              <span className="text-sm text-slate-400">{item.choice.description}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-4" data-html2canvas-ignore>
        <button 
          onClick={handleExportPdf}
          disabled={isExportingPdf}
          className="flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-500 text-white rounded-xl font-medium transition-colors disabled:opacity-50"
        >
          {isExportingPdf ? <Loader2 className="animate-spin" size={20} /> : <Download size={20} />}
          Export PDF
        </button>
        <button 
          onClick={handleGenerateScaffold}
          className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-medium transition-colors"
        >
          <Code size={20} />
          Generate Scaffold
        </button>
      </div>
    </motion.div>
  );
};
