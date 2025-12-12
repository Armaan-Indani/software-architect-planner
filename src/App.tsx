import { useProjectStore } from './store/useProjectStore';
import { LandingPage } from './components/LandingPage';
import { FlowchartView } from './components/FlowchartView';

function App() {
  const { nodes } = useProjectStore();

  return (
    <div className="min-h-screen bg-dark-bg text-slate-200">
      <nav className="fixed top-0 left-0 right-0 p-6 z-50 pointer-events-none">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="font-bold text-xl pointer-events-auto">
            Architect<span className="text-primary-500">.ai</span>
          </div>
          {/* Menu could go here */}
        </div>
      </nav>

      <main className="pt-20 pb-24">
        {nodes.length === 0 ? <LandingPage /> : <FlowchartView />}
      </main>
    </div>
  );
}

export default App;
