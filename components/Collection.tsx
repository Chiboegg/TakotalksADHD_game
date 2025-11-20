import React from 'react';
import { CollectionProps } from '../types';
import { Trash2, X, Calendar } from 'lucide-react';

const Collection: React.FC<CollectionProps> = ({ items, onClose, onRemove }) => {
  return (
    <div className="fixed inset-0 bg-tako-light z-50 flex flex-col h-full animate-slide-up">
      {/* Header */}
      <div className="bg-white shadow-sm p-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
            <span className="text-2xl">🎒</span>
            <h2 className="text-xl font-bold text-tako-purple">我的收藏冊</h2>
            <span className="bg-tako-orange/20 text-tako-dark text-xs px-2 py-1 rounded-full font-bold">
                {items.length}
            </span>
        </div>
        <button 
            onClick={onClose}
            className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
        >
            <X size={20} className="text-gray-600" />
        </button>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4 opacity-60">
                <div className="text-6xl grayscale">🐙</div>
                <p>還沒有收藏任何扭蛋喔</p>
                <p className="text-sm">快去轉幾顆回來吧！</p>
            </div>
        ) : (
            items.map((item) => (
                <div key={item.id} className="bg-white p-5 rounded-2xl shadow-sm border border-orange-100 flex flex-col gap-3 relative group">
                    <p className="text-lg text-tako-text font-medium leading-relaxed pr-8">
                        {item.text}
                    </p>
                    <div className="flex justify-between items-center pt-2 border-t border-gray-50 mt-1">
                        <div className="flex items-center gap-1 text-xs text-gray-400">
                            <Calendar size={12} />
                            <span>
                                {item.dateCollected 
                                    ? new Date(item.dateCollected).toLocaleDateString() 
                                    : '未知日期'}
                            </span>
                        </div>
                        <button 
                            onClick={() => onRemove(item.id)}
                            className="text-gray-300 hover:text-red-500 transition-colors p-2"
                            aria-label="Delete"
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>
                </div>
            ))
        )}
      </div>
      
      <div className="h-6 bg-gradient-to-t from-tako-light to-transparent sticky bottom-0 pointer-events-none"></div>
    </div>
  );
};

export default Collection;