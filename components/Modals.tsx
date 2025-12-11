import React, { useState } from 'react';
import { GlassCard } from './GlassCard';
import { X, Video, Home, Calendar, Clock, MapPin, Activity } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  isElderly: boolean;
}

export const VideoConsultModal: React.FC<ModalProps> = ({ isOpen, onClose, isElderly }) => {
  if (!isOpen) return null;
  const textSize = isElderly ? "text-lg" : "text-sm";
  const headingSize = isElderly ? "text-2xl" : "text-xl";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <GlassCard className="w-full max-w-md relative z-10 animate-fade-in-up">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full">
          <X className="w-6 h-6" />
        </button>
        
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-medical-blue/30 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-md border border-white/20">
            <Video className="w-8 h-8 text-white" />
          </div>
          <h2 className={`${headingSize} font-bold`}>Video Consultation</h2>
          <p className="text-white/70 mt-2">Find an available doctor now</p>
        </div>

        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onClose(); alert('Connecting to doctor...'); }}>
          <div>
            <label className={`block text-white/80 mb-2 ${textSize}`}>Specialty</label>
            <select className={`w-full bg-white/10 border border-white/20 rounded-lg p-3 text-white focus:outline-none focus:ring-2 focus:ring-medical-blue ${textSize}`}>
              <option className="text-black" value="gp">General Practitioner</option>
              <option className="text-black" value="cardio">Cardiologist</option>
              <option className="text-black" value="endo">Endocrinologist</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
               <label className={`block text-white/80 mb-2 ${textSize}`}>Date</label>
               <div className="relative">
                 <Calendar className="absolute left-3 top-3 w-5 h-5 text-white/50" />
                 <input type="date" className={`w-full bg-white/10 border border-white/20 rounded-lg p-3 pl-10 text-white focus:outline-none focus:ring-2 focus:ring-medical-blue ${textSize}`} />
               </div>
            </div>
            <div>
               <label className={`block text-white/80 mb-2 ${textSize}`}>Time</label>
               <div className="relative">
                 <Clock className="absolute left-3 top-3 w-5 h-5 text-white/50" />
                 <input type="time" className={`w-full bg-white/10 border border-white/20 rounded-lg p-3 pl-10 text-white focus:outline-none focus:ring-2 focus:ring-medical-blue ${textSize}`} />
               </div>
            </div>
          </div>

          <div className="bg-medical-blue/20 p-3 rounded-lg border border-medical-blue/30 mt-4">
            <p className={`text-center text-medical-teal ${textSize}`}>Note: Your report will be shared securely.</p>
          </div>

          <button type="submit" className={`w-full bg-gradient-to-r from-medical-blue to-medical-teal p-4 rounded-lg font-bold shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-200 mt-4 ${textSize}`}>
            Start Video Call
          </button>
        </form>
      </GlassCard>
    </div>
  );
};

export const HomeVisitModal: React.FC<ModalProps> = ({ isOpen, onClose, isElderly }) => {
  if (!isOpen) return null;
  const textSize = isElderly ? "text-lg" : "text-sm";
  const headingSize = isElderly ? "text-2xl" : "text-xl";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <GlassCard className="w-full max-w-md relative z-10 animate-fade-in-up">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full">
          <X className="w-6 h-6" />
        </button>
        
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-medical-teal/30 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-md border border-white/20">
            <Home className="w-8 h-8 text-white" />
          </div>
          <h2 className={`${headingSize} font-bold`}>Request Home Visit</h2>
          <p className="text-white/70 mt-2">A nurse or doctor will come to you</p>
        </div>

        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onClose(); alert('Visit requested successfully!'); }}>
          <div>
            <label className={`block text-white/80 mb-2 ${textSize}`}>Your Address</label>
            <div className="relative">
                <MapPin className="absolute left-3 top-3.5 w-5 h-5 text-white/50" />
                <input type="text" placeholder="123 Main St..." className={`w-full bg-white/10 border border-white/20 rounded-lg p-3 pl-10 text-white focus:outline-none focus:ring-2 focus:ring-medical-teal placeholder-white/30 ${textSize}`} />
            </div>
          </div>

          <div>
             <label className={`block text-white/80 mb-2 ${textSize}`}>Urgency</label>
             <div className="flex gap-2">
                 {['Routine', 'Urgent', 'Emergency'].map((level) => (
                     <label key={level} className="flex-1 cursor-pointer">
                         <input type="radio" name="urgency" value={level} className="peer sr-only" />
                         <div className={`text-center p-2 rounded-lg border border-white/20 bg-white/5 peer-checked:bg-medical-teal peer-checked:border-medical-teal peer-checked:font-bold transition-all ${textSize}`}>
                             {level}
                         </div>
                     </label>
                 ))}
             </div>
          </div>

          <div className="space-y-2 pt-2">
             <label className={`flex items-center gap-3 cursor-pointer ${textSize}`}>
                 <input type="checkbox" className="w-5 h-5 rounded border-white/30 bg-white/10 text-medical-teal focus:ring-medical-teal" />
                 <span>Mobility Issues / Elderly Care</span>
             </label>
             <label className={`flex items-center gap-3 cursor-pointer ${textSize}`}>
                 <input type="checkbox" className="w-5 h-5 rounded border-white/30 bg-white/10 text-medical-teal focus:ring-medical-teal" />
                 <span>Infection Isolation Required</span>
             </label>
          </div>

          <button type="submit" className={`w-full bg-gradient-to-r from-medical-teal to-green-500 p-4 rounded-lg font-bold shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-200 mt-4 ${textSize}`}>
            Confirm Request
          </button>
        </form>
      </GlassCard>
    </div>
  );
};
