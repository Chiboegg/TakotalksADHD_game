import React from 'react';
import { GachaponProps } from '../types';
import { Sparkles } from 'lucide-react';

const GachaponMachine: React.FC<GachaponProps> = ({ isSpinning, onSpin }) => {
  return (
    <div className="relative flex flex-col items-center justify-center w-full max-w-xs mx-auto mt-4">
      {/* Machine Top / Dome */}
      <div className="w-64 h-64 bg-white/50 rounded-full border-4 border-tako-orange relative overflow-hidden backdrop-blur-sm shadow-lg z-10">
        {/* Capsules inside */}
        <div className={`absolute inset-0 flex items-center justify-center transition-transform duration-500 ${isSpinning ? 'animate-spin' : ''}`}>
          <div className="absolute top-10 left-10 w-12 h-12 bg-blue-300 rounded-full border-2 border-white/50 shadow-inner transform rotate-12"></div>
          <div className="absolute bottom-12 right-8 w-14 h-14 bg-pink-300 rounded-full border-2 border-white/50 shadow-inner transform -rotate-12"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-tako-orange rounded-full border-4 border-white/30 shadow-lg flex items-center justify-center">
            <span className="text-2xl">🐙</span>
          </div>
          <div className="absolute bottom-6 left-12 w-10 h-10 bg-yellow-300 rounded-full border-2 border-white/50 shadow-inner"></div>
          <div className="absolute top-8 right-12 w-11 h-11 bg-purple-300 rounded-full border-2 border-white/50 shadow-inner"></div>
        </div>
        
        {/* Glass shine reflection */}
        <div className="absolute top-4 left-8 w-20 h-12 bg-white/40 rounded-full transform -rotate-12 blur-sm"></div>
      </div>

      {/* Machine Body */}
      <div className="w-72 h-48 bg-tako-orange rounded-b-3xl rounded-t-xl -mt-10 pt-12 relative shadow-xl border-b-8 border-tako-dark flex flex-col items-center">
        
        {/* Decorative Stripe */}
        <div className="absolute top-4 left-0 right-0 h-4 bg-tako-dark/20"></div>

        {/* Control Panel Area */}
        <div className="bg-white/90 rounded-xl p-3 shadow-inner w-48 flex flex-col items-center justify-center mb-4">
            <div className="text-tako-purple font-bold text-sm mb-1 tracking-wider">INSERT COIN</div>
            <div className="w-full h-2 bg-gray-300 rounded-full overflow-hidden">
                <div className="h-full w-full bg-yellow-400 animate-pulse"></div>
            </div>
        </div>

        {/* Spin Button / Dial */}
        <button 
          onClick={onSpin}
          disabled={isSpinning}
          className={`
            w-20 h-20 rounded-full border-4 border-white shadow-lg flex items-center justify-center
            transform transition-all duration-300 active:scale-95
            ${isSpinning ? 'bg-gray-300 rotate-180' : 'bg-yellow-400 hover:bg-yellow-300 hover:scale-105'}
          `}
          aria-label="Spin the gachapon"
        >
          <div className="w-full h-4 bg-yellow-600/30 absolute"></div>
          <div className="h-full w-4 bg-yellow-600/30 absolute"></div>
          <Sparkles className={`w-8 h-8 text-white ${isSpinning ? 'opacity-50' : 'animate-pulse'}`} />
        </button>
        
        {/* Exit Chute */}
        <div className="absolute -bottom-6 w-32 h-12 bg-gray-800 rounded-b-xl border-4 border-tako-dark flex items-end justify-center overflow-hidden">
             <div className="w-full h-4 bg-black/50"></div>
        </div>
      </div>
      
      {/* Floor Shadow */}
      <div className="w-64 h-4 bg-black/10 rounded-[100%] mt-8 blur-sm"></div>
    </div>
  );
};

export default GachaponMachine;