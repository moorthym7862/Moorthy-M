import React, { useState } from 'react';
import { GlassCard } from './components/GlassCard';
import { AnalysisResult } from './types';
import { analyzeMedicalReport } from './services/geminiService';
import { AnalysisDisplay } from './components/AnalysisDisplay';
import { VideoConsultModal, HomeVisitModal } from './components/Modals';
import { Upload, FileText, Heart, Video, Home, Phone, Loader2, ArrowLeft, ShieldCheck } from 'lucide-react';

function App() {
  const [file, setFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isElderly, setIsElderly] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [showHomeModal, setShowHomeModal] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setIsLoading(true);
      setError(null);
      try {
        const result = await analyzeMedicalReport(selectedFile);
        setAnalysis(result);
      } catch (err) {
        setError("Failed to analyze report. Please try again with a clearer image.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const reset = () => {
    setFile(null);
    setAnalysis(null);
    setError(null);
  };

  // Dynamic text sizes based on Elderly Mode
  const baseText = isElderly ? "text-lg" : "text-base";
  const titleText = isElderly ? "text-4xl" : "text-3xl";

  return (
    <div className={`min-h-screen pb-safe ${isElderly ? 'leading-relaxed' : ''}`}>
      
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-white/5 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2" onClick={reset}>
             <div className="bg-medical-blue p-2 rounded-lg shadow-lg cursor-pointer">
               <Heart className="text-white w-6 h-6 fill-current" />
             </div>
             <div>
                <h1 className={`font-bold text-white tracking-tight ${isElderly ? 'text-2xl' : 'text-xl'}`}>MediClear</h1>
             </div>
          </div>
          
          <button 
            onClick={() => setIsElderly(!isElderly)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all ${isElderly ? 'bg-medical-teal text-white border-medical-teal shadow-[0_0_15px_rgba(95,189,189,0.5)]' : 'bg-white/10 border-white/20 text-white/80 hover:bg-white/20'}`}
          >
            <Heart className={`w-4 h-4 ${isElderly ? 'fill-white' : ''}`} />
            <span className="font-medium text-sm">{isElderly ? 'Care Mode ON' : 'Care Mode'}</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 px-4 max-w-3xl mx-auto min-h-screen flex flex-col">
        
        {/* Intro / Upload State */}
        {!analysis && !isLoading && (
          <div className="flex-1 flex flex-col justify-center items-center gap-8 animate-fade-in-up">
            <div className="text-center space-y-4 max-w-lg">
              <h2 className={`font-bold text-white ${titleText} drop-shadow-lg`}>
                Understanding Your Health, Simplified.
              </h2>
              <p className={`text-white/80 ${baseText}`}>
                Upload your medical report photo or PDF. We'll explain it in plain English.
              </p>
            </div>

            <label className="group relative w-full max-w-md aspect-[4/3] flex flex-col items-center justify-center border-2 border-dashed border-white/30 rounded-3xl bg-white/5 hover:bg-white/10 transition-all cursor-pointer backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-medical-blue/20 to-medical-teal/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10 flex flex-col items-center gap-4 p-8 text-center">
                <div className="p-4 bg-white/10 rounded-full shadow-[0_0_30px_rgba(255,255,255,0.1)] group-hover:scale-110 transition-transform duration-300">
                   <Upload className="w-10 h-10 text-white" />
                </div>
                <div className="space-y-1">
                  <span className={`font-semibold text-white block ${isElderly ? 'text-xl' : 'text-lg'}`}>Tap to Upload Report</span>
                  <span className="text-sm text-white/60">Supports JPG, PNG</span>
                </div>
              </div>
              <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
            </label>

            <div className="flex gap-4 text-white/50 text-sm">
               <div className="flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Private & Secure</span>
               </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="flex-1 flex flex-col items-center justify-center text-center">
             <div className="relative">
                <div className="absolute inset-0 bg-medical-teal/30 blur-xl rounded-full animate-pulse-slow"></div>
                <Loader2 className="w-16 h-16 text-white animate-spin relative z-10" />
             </div>
             <h3 className={`mt-8 font-semibold text-white ${isElderly ? 'text-2xl' : 'text-xl'}`}>Analyzing your report...</h3>
             <p className="text-white/70 mt-2">Identifying medical terms and values</p>
          </div>
        )}

        {/* Results State */}
        {analysis && !isLoading && (
          <div className="animate-fade-in-up">
            <button 
              onClick={reset}
              className="mb-6 flex items-center gap-2 text-white/70 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Analyze Another Report</span>
            </button>

            <AnalysisDisplay data={analysis} isElderly={isElderly} />
          </div>
        )}
      </main>

      {/* Floating Action Bar (Only when analysis is present) */}
      {analysis && !isLoading && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/50 to-transparent backdrop-blur-[2px] z-30">
          <div className="max-w-2xl mx-auto flex gap-4">
             {/* If critical or elderly, highlight Home Visit or Emergency */}
             
             {isElderly && (
               <button className="flex-none p-4 rounded-2xl bg-red-500/80 backdrop-blur-md border border-red-400 shadow-lg text-white flex items-center justify-center">
                 <Phone className="w-6 h-6 animate-pulse" />
               </button>
             )}

             <button 
                onClick={() => setShowVideoModal(true)}
                className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg hover:bg-white/20 active:scale-95 transition-all text-white font-semibold ${baseText}`}
             >
                <Video className="w-5 h-5" />
                <span>Video Consult</span>
             </button>

             <button 
                onClick={() => setShowHomeModal(true)}
                className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl bg-gradient-to-r from-medical-blue to-medical-teal border border-white/20 shadow-lg hover:shadow-[0_0_20px_rgba(74,144,226,0.5)] active:scale-95 transition-all text-white font-semibold ${baseText}`}
             >
                <Home className="w-5 h-5" />
                <span>Home Visit</span>
             </button>
          </div>
        </div>
      )}

      {/* Error Toast */}
      {error && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-red-500/90 text-white px-6 py-3 rounded-full shadow-xl backdrop-blur-md z-50 animate-bounce">
          {error}
        </div>
      )}

      {/* Modals */}
      <VideoConsultModal 
        isOpen={showVideoModal} 
        onClose={() => setShowVideoModal(false)} 
        isElderly={isElderly}
      />
      <HomeVisitModal 
        isOpen={showHomeModal} 
        onClose={() => setShowHomeModal(false)} 
        isElderly={isElderly}
      />

    </div>
  );
}

export default App;
