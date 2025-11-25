import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { Wizard } from './components/Wizard';
import { Roadmap } from './components/Roadmap';
import { UserSelection, RoadmapData } from './types';
import { generateRoadmap } from './services/geminiService';
import { Globe } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<'hero' | 'wizard' | 'roadmap'>('hero');
  const [selection, setSelection] = useState<UserSelection | null>(null);
  const [roadmapData, setRoadmapData] = useState<RoadmapData | null>(null);
  const [loading, setLoading] = useState(false);

  const handleStart = () => {
    setView('wizard');
  };

  const handleWizardSubmit = async (data: UserSelection) => {
    setSelection(data);
    setLoading(true);
    
    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    try {
      if (!data.visaType) throw new Error("Visa type is required");
      const result = await generateRoadmap(data.destination, data.visaType, data.additionalInfo);
      setRoadmapData(result);
      setView('roadmap');
    } catch (error) {
      alert("Something went wrong generating your roadmap. Please try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setView('hero');
    setSelection(null);
    setRoadmapData(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center cursor-pointer" onClick={() => setView('hero')}>
              <Globe className="h-8 w-8 text-indigo-600" />
              <span className="ml-2 text-xl font-bold text-slate-800">Probashi<span className="text-teal-600">Guide</span></span>
            </div>
            <div className="flex items-center">
              <span className="text-sm font-medium text-slate-500 mr-4 hidden md:block">AI-Powered Immigration Assistant</span>
              <div className="h-8 w-8 rounded-full bg-red-600 border-2 border-green-600 flex items-center justify-center text-white text-xs font-bold" title="Made for Bangladesh">
                BD
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {view === 'hero' && <Hero onStart={handleStart} />}
        
        {view === 'wizard' && (
          <div className="py-12 px-4 sm:px-6 lg:px-8">
             <div className="text-center mb-10">
                <h2 className="text-3xl font-extrabold text-slate-900">Let's plan your journey</h2>
                <p className="mt-2 text-lg text-slate-600">Tell us where you want to go and why.</p>
             </div>
             <Wizard onSubmit={handleWizardSubmit} isLoading={loading} />
          </div>
        )}

        {view === 'roadmap' && roadmapData && selection && (
          <Roadmap 
            data={roadmapData} 
            userSelection={selection} 
            onReset={handleReset} 
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Globe className="h-6 w-6 text-teal-400" />
                <span className="ml-2 text-lg font-bold text-white">ProbashiGuide</span>
              </div>
              <p className="text-sm text-slate-400">
                Empowering Bangladeshis to travel the world safely and legally. 
                Say no to illegal channels.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Important Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="http://www.bmet.gov.bd/" className="hover:text-teal-400">BMET Official Site</a></li>
                <li><a href="https://mofa.gov.bd/" className="hover:text-teal-400">Ministry of Foreign Affairs</a></li>
                <li><a href="https://www.probashi.gov.bd/" className="hover:text-teal-400">Ministry of Expatriates</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Disclaimer</h4>
              <p className="text-xs text-slate-500">
                This website uses AI to generate guides. Information may vary. 
                Always verify with official embassies and government bodies. 
                We are not a legal firm.
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
            &copy; {new Date().getFullYear()} ProbashiGuide. Built with Google Gemini.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
