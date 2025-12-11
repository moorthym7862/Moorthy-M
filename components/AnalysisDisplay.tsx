import React, { useState } from 'react';
import { AnalysisResult, Finding, MedicalTerm } from '../types';
import { GlassCard } from './GlassCard';
import { ChevronDown, ChevronUp, AlertCircle, CheckCircle, AlertTriangle, HelpCircle, BookOpen } from 'lucide-react';

interface Props {
  data: AnalysisResult;
  isElderly: boolean;
}

export const AnalysisDisplay: React.FC<Props> = ({ data, isElderly }) => {
  // Determine text sizes based on mode
  const textSize = isElderly ? "text-lg" : "text-base";
  const headingSize = isElderly ? "text-2xl" : "text-xl";

  return (
    <div className="space-y-6 w-full max-w-2xl mx-auto pb-24">
      
      {/* Emergency Banner */}
      {data.isEmergency && (
        <GlassCard className="!bg-red-500/20 !border-red-400/50 animate-pulse">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-red-500 rounded-full shadow-lg">
              <AlertTriangle className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className={`font-bold text-white ${headingSize}`}>Attention Needed</h3>
              <p className={`${textSize} text-white/90`}>
                Some values in your report appear critical. Please contact a doctor immediately.
              </p>
            </div>
          </div>
        </GlassCard>
      )}

      {/* Infectious Banner */}
      {data.isInfectious && (
        <GlassCard className="!bg-orange-500/20 !border-orange-400/50">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-orange-500 rounded-full shadow-lg">
              <AlertCircle className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className={`font-bold text-white ${headingSize}`}>Infection Precautions</h3>
              <p className={`${textSize} text-white/90`}>
                This report indicates a potential infection. Home isolation is recommended.
              </p>
            </div>
          </div>
        </GlassCard>
      )}

      {/* Summary */}
      <GlassCard delay={100}>
        <div className="flex items-center gap-3 mb-4 border-b border-white/10 pb-2">
          <BookOpen className="text-medical-teal" />
          <h2 className={`${headingSize} font-semibold text-white`}>Simple Summary</h2>
        </div>
        <p className={`${textSize} leading-relaxed text-white/90`}>
          {data.summary}
        </p>
      </GlassCard>

      {/* Findings */}
      <GlassCard delay={200}>
        <div className="flex items-center gap-3 mb-4 border-b border-white/10 pb-2">
          <AlertCircle className="text-medical-teal" />
          <h2 className={`${headingSize} font-semibold text-white`}>Important Findings</h2>
        </div>
        <div className="space-y-3">
          {data.findings.map((finding, idx) => (
            <FindingItem key={idx} finding={finding} textSize={textSize} />
          ))}
        </div>
      </GlassCard>

      {/* Medical Terms */}
      <GlassCard delay={300}>
        <div className="flex items-center gap-3 mb-4 border-b border-white/10 pb-2">
          <BookOpen className="text-medical-teal" />
          <h2 className={`${headingSize} font-semibold text-white`}>Medical Terms Explained</h2>
        </div>
        <div className="space-y-2">
          {data.terms.map((term, idx) => (
            <TermAccordion key={idx} term={term} textSize={textSize} />
          ))}
        </div>
      </GlassCard>

      {/* Questions */}
      <GlassCard delay={400}>
        <div className="flex items-center gap-3 mb-4 border-b border-white/10 pb-2">
          <HelpCircle className="text-medical-teal" />
          <h2 className={`${headingSize} font-semibold text-white`}>Questions for Your Doctor</h2>
        </div>
        <ul className="space-y-3">
          {data.questions.map((q, idx) => (
            <li key={idx} className={`flex items-start gap-3 ${textSize} text-white/90 bg-white/5 p-3 rounded-lg`}>
              <div className="mt-1 min-w-[20px] h-[20px] rounded border border-medical-teal/50 flex items-center justify-center">
                 <span className="block w-2 h-2 rounded-full bg-medical-teal/50"></span>
              </div>
              {q}
            </li>
          ))}
        </ul>
      </GlassCard>

    </div>
  );
};

const FindingItem: React.FC<{ finding: Finding; textSize: string }> = ({ finding, textSize }) => {
  const getColors = (status: string) => {
    switch (status) {
      case 'critical': return 'bg-red-500/20 border-red-500/40 text-red-100';
      case 'warning': return 'bg-orange-500/20 border-orange-500/40 text-orange-100';
      default: return 'bg-green-500/20 border-green-500/40 text-green-100';
    }
  };

  const getIcon = (status: string) => {
    switch (status) {
      case 'critical': return <AlertTriangle className="w-5 h-5 text-red-400" />;
      case 'warning': return <AlertCircle className="w-5 h-5 text-orange-400" />;
      default: return <CheckCircle className="w-5 h-5 text-green-400" />;
    }
  };

  return (
    <div className={`p-3 rounded-lg border flex items-start gap-3 ${getColors(finding.status)}`}>
      <div className="mt-1">{getIcon(finding.status)}</div>
      <p className={`${textSize} flex-1`}>{finding.description}</p>
    </div>
  );
};

const TermAccordion: React.FC<{ term: MedicalTerm; textSize: string }> = ({ term, textSize }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-white/10 rounded-lg overflow-hidden bg-white/5">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-3 text-left hover:bg-white/5 transition-colors"
      >
        <span className={`font-medium text-medical-teal ${textSize}`}>{term.term}</span>
        {isOpen ? <ChevronUp className="w-5 h-5 opacity-70" /> : <ChevronDown className="w-5 h-5 opacity-70" />}
      </button>
      {isOpen && (
        <div className={`p-3 pt-0 text-white/80 border-t border-white/5 ${textSize}`}>
          {term.definition}
        </div>
      )}
    </div>
  );
};
