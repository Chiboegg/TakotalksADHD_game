import React from 'react';
import { ResultCardProps } from '../types';
import { Share2, Heart, X, Check } from 'lucide-react';

const ResultCard: React.FC<ResultCardProps> = ({ text, onSave, onShare, onClose, isSaved }) => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden transform transition-all animate-pop-in flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-tako-purple p-4 flex justify-between items-center">
            <div className="flex items-center space-x-2 text-white">
                <span className="text-2xl">✨</span>
                <span className="font-bold tracking-wide">你的專屬扭蛋</span>
            </div>
            <button onClick={onClose} className="text-white/80 hover:text-white transition-colors">
                <X size={24} />
            </button>
        </div>

        {/* Content - Scrollable if text is long */}
        <div className="p-8 flex-grow flex flex-col items-center justify-center bg-gradient-to-b from-white to-tako-light text-center overflow-y-auto">
            <div className="mb-6 text-6xl animate-bounce-short">🐙</div>
            <p className="text-xl md:text-2xl font-medium text-tako-text leading-relaxed whitespace-pre-line">
                {text}
            </p>
        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-white border-t border-gray-100">
            <div className="flex gap-4">
                <button 
                    onClick={onShare}
                    className="flex-1 flex items-center justify-center gap-2 bg-tako-orange text-white py-3 px-4 rounded-xl font-bold shadow-md hover:bg-tako-dark transition-colors transform active:scale-95"
                >
                    <Share2 size={20} />
                    分享
                </button>
                
                <button 
                    onClick={onSave}
                    disabled={isSaved}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold shadow-md transition-all transform active:scale-95 border-2
                        ${isSaved 
                            ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-default' 
                            : 'bg-white text-tako-purple border-tako-purple hover:bg-tako-purple hover:text-white'
                        }
                    `}
                >
                    {isSaved ? <Check size={20} /> : <Heart size={20} />}
                    {isSaved ? '已收藏' : '收藏'}
                </button>
            </div>
            
            {/* Promo Text for Context */}
            <div className="mt-4 text-center text-xs text-gray-400">
                把溫暖帶給更多人 ✨
            </div>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;