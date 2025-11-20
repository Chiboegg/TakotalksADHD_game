import React, { useState, useEffect, useCallback } from 'react';
import { Quote } from './types';
import { QUOTES, INSTAGRAM_HANDLE, PROMO_TEXT } from './constants';
import GachaponMachine from './components/GachaponMachine';
import ResultCard from './components/ResultCard';
import Collection from './components/Collection';
import { BookOpen } from 'lucide-react';

const STORAGE_KEY = 'tako_adhd_collection';

const App: React.FC = () => {
  // State
  const [currentQuote, setCurrentQuote] = useState<string | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [showCollection, setShowCollection] = useState(false);
  const [collection, setCollection] = useState<Quote[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isSavedCurrent, setIsSavedCurrent] = useState(false);

  // Load collection from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setCollection(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse collection", e);
      }
    }
  }, []);

  // Check if current quote is already saved
  useEffect(() => {
    if (currentQuote) {
        const exists = collection.some(item => item.text === currentQuote);
        setIsSavedCurrent(exists);
    } else {
        setIsSavedCurrent(false);
    }
  }, [currentQuote, collection]);

  // Helper: Show Toast
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  // Handler: Draw a card
  const handleSpin = useCallback(() => {
    if (isSpinning) return;
    
    setIsSpinning(true);
    
    // Simulate machine time
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * QUOTES.length);
      setCurrentQuote(QUOTES[randomIndex]);
      setIsSpinning(false);
    }, 1500);
  }, [isSpinning]);

  // Handler: Save to Collection
  const handleSave = useCallback(() => {
    if (!currentQuote) return;
    
    if (isSavedCurrent) {
        showToast("已經在收藏冊裡囉！");
        return;
    }

    const newQuote: Quote = {
        id: Date.now().toString(),
        text: currentQuote,
        dateCollected: Date.now()
    };

    const newCollection = [newQuote, ...collection];
    setCollection(newCollection);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newCollection));
    showToast("成功加入收藏冊！🎒");
  }, [currentQuote, collection, isSavedCurrent]);

  // Handler: Share
  const handleShare = useCallback(() => {
    if (!currentQuote) return;

    const shareText = `${currentQuote}\n\n${PROMO_TEXT}\nInstagram: ${INSTAGRAM_HANDLE}`;
    
    navigator.clipboard.writeText(shareText).then(() => {
        showToast("內容已複製！快去貼上分享吧 ✨");
    }).catch(() => {
        showToast("複製失敗，請手動截圖分享 📷");
    });
  }, [currentQuote]);

  // Handler: Remove from Collection
  const handleRemoveFromCollection = (id: string) => {
      const newCollection = collection.filter(q => q.id !== id);
      setCollection(newCollection);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newCollection));
  };

  return (
    <div className="min-h-screen bg-tako-light flex flex-col items-center relative overflow-hidden font-sans">
      {/* Background Elements */}
      <div className="absolute top-[-15%] right-[-15%] w-[500px] h-[500px] bg-[#FFE8D6] rounded-full blur-3xl pointer-events-none opacity-80"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-[#E0E7FF] rounded-full blur-3xl pointer-events-none opacity-60"></div>

      {/* Navbar / Header */}
      <header className="w-full px-6 pt-8 flex justify-between items-start z-10 max-w-md">
        <div className="flex flex-col items-start">
            <h1 className="text-xl font-bold text-tako-dark tracking-wide leading-none mb-1">
                Tako Talks ADHD
            </h1>
            <p className="text-[10px] text-gray-500 font-medium tracking-wide">Neurospicy Gachapon</p>
            <a 
                href={`https://instagram.com/${INSTAGRAM_HANDLE.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#5C8AE6] pt-1 block font-medium hover:opacity-80 transition-opacity"
            >
                Instagram{INSTAGRAM_HANDLE}
            </a>
        </div>
        
        <button 
            onClick={() => setShowCollection(true)}
            className="bg-white/60 backdrop-blur-sm p-3 rounded-2xl shadow-sm hover:shadow-md transition-all text-gray-600 border border-white/50 relative group mt-1"
            aria-label="View Collection"
        >
            <BookOpen size={24} strokeWidth={1.5} />
            {collection.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[11px] flex items-center justify-center rounded-full font-bold border-2 border-[#FFF3E0]">
                    {collection.length}
                </span>
            )}
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full flex flex-col items-center px-4 pb-12 max-w-md relative z-0">
        
        {/* Introduction Text */}
        <div className="text-center mb-2 mt-6 flex flex-col items-center">
            <div className="bg-white px-6 py-2 rounded-full text-sm text-tako-dark font-bold shadow-sm border border-orange-100 mb-5 tracking-wide">
                今天的心情如何？
            </div>
            <h2 className="text-3xl font-bold text-gray-800 tracking-tight leading-snug">
                來轉一顆<br/>
                <span className="text-tako-orange">ADHD扭蛋</span> 吧！
            </h2>
        </div>

        {/* Machine */}
        <div className="transform scale-95 sm:scale-100 transition-transform mt-4">
             <GachaponMachine isSpinning={isSpinning} onSpin={handleSpin} />
        </div>
        
        {/* Simple footer inside main to maintain flow */}
         <div className="mt-8 text-center opacity-60">
            <p className="text-[10px] text-gray-400 tracking-wider">FOLLOW FOR MORE NEURODIVERGENT JOY ✨</p>
        </div>

      </main>

      {/* Overlays */}
      
      {/* Result Card */}
      {currentQuote && (
        <ResultCard 
            text={currentQuote}
            onSave={handleSave}
            onShare={handleShare}
            onClose={() => setCurrentQuote(null)}
            isSaved={isSavedCurrent}
        />
      )}

      {/* Collection View */}
      {showCollection && (
        <Collection 
            items={collection}
            onClose={() => setShowCollection(false)}
            onRemove={handleRemoveFromCollection}
        />
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gray-800/90 text-white px-6 py-3 rounded-2xl shadow-xl z-[60] animate-pop-in flex items-center gap-2 text-sm font-medium whitespace-nowrap backdrop-blur-sm">
            <span>🐙</span> {toastMessage}
        </div>
      )}

    </div>
  );
};

export default App;