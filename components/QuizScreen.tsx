import React, { useState, useEffect } from 'react';
import { VocabularyWord, Category, QuizMode } from '../types';
import { Eye, Check, X, Volume2, LogOut, Save } from 'lucide-react';
import { stripArticle } from '../utils';

interface QuizScreenProps {
  word: VocabularyWord;
  currentIndex: number;
  total: number;
  mode: QuizMode;
  onResult: (correct: boolean) => void;
  onExit: () => void;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({ word, currentIndex, total, mode, onResult, onExit }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showAnimation, setShowAnimation] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');

  // Logic for Gender Mode Display
  const displayWord = mode === QuizMode.GENDER ? stripArticle(word.french) : word.french;
  
  // Reset state when word changes
  useEffect(() => {
    window.speechSynthesis.cancel();
    setIsFlipped(false);
    setFeedback('none');
    setShowAnimation(true);
    const timer = setTimeout(() => setShowAnimation(false), 500);
    return () => {
      clearTimeout(timer);
      window.speechSynthesis.cancel();
    };
  }, [word]);

  const speakFrench = (text: string) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'fr-FR';
    utterance.rate = 0.9; 
    window.speechSynthesis.speak(utterance);
  };

  const handleShow = () => {
    setIsFlipped(true);
  };

  const handleExitClick = () => {
    setIsSaving(true);
    onExit();
  };

  // Gender Mode Logic
  const handleGenderGuess = (guessMasc: boolean) => {
    const isMasc = word.category === Category.MascNoun || 
                   word.category === Category.Sport || 
                   word.category === Category.Place && word.french.startsWith('un ') ||
                   word.category === Category.Place && word.french.startsWith('le ');
                   
    // Simple check based on category maps for this Unit's specific data structure
    // Since we filtered for Nouns/Sports/Places/Equip primarily:
    let actuallyMasc = false;
    if (word.category === Category.MascNoun || word.category === Category.Sport) actuallyMasc = true;
    else if (word.category === Category.FemNoun) actuallyMasc = false;
    else if (word.category === Category.Equipment || word.category === Category.Place) {
       // Fallback to checking the article in the original string since Equip/Place categories are mixed
       actuallyMasc = /^(un |le |l')/i.test(word.french); 
    }

    const isCorrect = (guessMasc && actuallyMasc) || (!guessMasc && !actuallyMasc);
    
    setFeedback(isCorrect ? 'correct' : 'wrong');
    
    // Play sound
    speakFrench(word.french); // Say full word with article after guess

    setTimeout(() => {
      onResult(isCorrect);
    }, 1500); // Wait 1.5s to show feedback
  };

  const categoryColors: Record<string, string> = {
    'Nom Masculin': 'bg-blue-100 text-blue-800',
    'Nom Féminin': 'bg-pink-100 text-pink-800',
    'Sport': 'bg-green-100 text-green-800',
    'Verbe': 'bg-orange-100 text-orange-800',
    'Équipement': 'bg-purple-100 text-purple-800',
    'Lieu': 'bg-yellow-100 text-yellow-800',
    'Adj/Exp': 'bg-gray-100 text-gray-800',
  };

  return (
    <div className={`flex flex-col items-center justify-center min-h-screen p-4 transition-colors duration-500 ${feedback === 'correct' ? 'bg-green-50' : feedback === 'wrong' ? 'bg-red-50' : 'bg-gray-50'} relative`}>
      
      {/* Top Bar */}
      <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-center z-10">
        <button 
          onClick={handleExitClick}
          disabled={isSaving}
          className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-200 text-gray-700 font-bold hover:bg-gray-50 transition"
        >
          {isSaving ? (
            <>
              <Save className="w-5 h-5 animate-spin text-brand-500" />
              <span>جاري الحفظ...</span>
            </>
          ) : (
            <>
              <LogOut className="w-5 h-5 text-red-500 transform rotate-180" />
              <span>خروج وحفظ</span>
            </>
          )}
        </button>
        <div className="bg-white px-4 py-2 rounded-xl shadow-sm font-bold text-gray-600 font-arabic">
          {mode === QuizMode.MEANING ? 'اختبار المعاني' : 'مذكر ولا مؤنث؟'}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full max-w-md mb-6 mt-12">
        <div className="flex justify-between text-sm text-gray-500 mb-2 font-bold">
          <span>{currentIndex + 1} / {total}</span>
          <span className="font-arabic">التقدم</span>
        </div>
        <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-brand-500 transition-all duration-300 ease-out"
            style={{ width: `${((currentIndex) / total) * 100}%` }}
          />
        </div>
      </div>

      {/* Card Container */}
      <div className={`relative w-full max-w-md aspect-[4/5] md:aspect-[4/3] perspective-1000 ${showAnimation ? 'animate-pulse' : ''}`}>
        <div className={`w-full h-full relative bg-white rounded-3xl shadow-2xl border-b-4 ${feedback === 'correct' ? 'border-green-400' : feedback === 'wrong' ? 'border-red-400' : 'border-gray-200'} flex flex-col items-center justify-center p-8 text-center transition-all duration-300`}>
          
          {/* Tag (Only show in Meaning Mode or AFTER answer in Gender mode) */}
          {(mode === QuizMode.MEANING || feedback !== 'none') && (
            <div className={`absolute top-6 right-6 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${categoryColors[word.category] || 'bg-gray-100'}`}>
              {word.category}
            </div>
          )}

          {/* Feedback Icon Overlay for Gender Mode */}
          {feedback === 'correct' && <div className="absolute inset-0 flex items-center justify-center bg-green-50/80 rounded-3xl z-20"><Check className="w-24 h-24 text-green-600 animate-bounce" /></div>}
          {feedback === 'wrong' && <div className="absolute inset-0 flex items-center justify-center bg-red-50/80 rounded-3xl z-20"><X className="w-24 h-24 text-red-600 animate-bounce" /></div>}


          {/* The Word */}
          <div className="flex-1 flex flex-col justify-center items-center w-full">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 font-sans">
              {/* Show full word (with article) IF feedback is shown in Gender mode, otherwise stripped */}
              {mode === QuizMode.GENDER && feedback !== 'none' ? word.french : displayWord}
            </h2>
            
            {/* Audio Button */}
            {(mode === QuizMode.MEANING || feedback !== 'none') && (
               <button 
               onClick={(e) => { e.stopPropagation(); speakFrench(word.french); }}
               className="p-3 bg-gray-100 rounded-full hover:bg-brand-100 hover:text-brand-600 transition text-gray-600 active:scale-95"
             >
               <Volume2 className="w-8 h-8" />
             </button>
            )}
           
          </div>

          {/* Meaning Section (Only for Meaning Mode) */}
          {mode === QuizMode.MEANING && (
            <>
              <div className={`w-16 h-1 bg-gray-200 rounded-full my-6 transition-opacity duration-300 ${isFlipped ? 'opacity-100' : 'opacity-0'}`} />
              <div className={`flex-1 flex flex-col justify-center items-center w-full transition-all duration-300 ${isFlipped ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
                {isFlipped && (
                  <h3 className="text-3xl md:text-4xl font-bold text-brand-600 font-arabic" dir="rtl">
                    {word.arabic}
                  </h3>
                )}
              </div>
            </>
          )}

        </div>
      </div>

      {/* Controls Area */}
      <div className="w-full max-w-md mt-8 h-24">
        
        {/* === MEANING MODE CONTROLS === */}
        {mode === QuizMode.MEANING && (
          !isFlipped ? (
            <button 
              onClick={handleShow}
              className="w-full h-16 bg-brand-600 hover:bg-brand-500 text-white text-xl font-bold rounded-2xl shadow-lg flex items-center justify-center gap-3 transition-transform active:scale-95"
            >
              <Eye className="w-6 h-6" />
              <span className="font-arabic">وريني الإجابة</span>
            </button>
          ) : (
            <div className="flex gap-4 h-16">
              <button 
                onClick={() => onResult(false)}
                className="flex-1 bg-red-100 hover:bg-red-200 text-red-600 border-2 border-red-200 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-transform active:scale-95"
              >
                <X className="w-6 h-6" />
                <span className="font-arabic">ماعرفتهاش</span>
              </button>
              <button 
                onClick={() => onResult(true)}
                className="flex-1 bg-green-100 hover:bg-green-200 text-green-600 border-2 border-green-200 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-transform active:scale-95"
              >
                <Check className="w-6 h-6" />
                <span className="font-arabic">صح، عرفتها</span>
              </button>
            </div>
          )
        )}

        {/* === GENDER MODE CONTROLS === */}
        {mode === QuizMode.GENDER && feedback === 'none' && (
           <div className="flex gap-4 h-16">
             <button 
               onClick={() => handleGenderGuess(true)}
               className="flex-1 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold text-xl shadow-lg transition-transform active:scale-95 flex flex-col items-center justify-center leading-none"
             >
               <span>Masculin</span>
               <span className="text-xs opacity-75 font-arabic mt-1">مذكر</span>
             </button>
             <button 
               onClick={() => handleGenderGuess(false)}
               className="flex-1 bg-pink-600 hover:bg-pink-500 text-white rounded-2xl font-bold text-xl shadow-lg transition-transform active:scale-95 flex flex-col items-center justify-center leading-none"
             >
               <span>Féminin</span>
               <span className="text-xs opacity-75 font-arabic mt-1">مؤنث</span>
             </button>
           </div>
        )}

        {/* Wait Message for Gender Feedback */}
        {mode === QuizMode.GENDER && feedback !== 'none' && (
          <div className="flex items-center justify-center h-16 text-gray-500 font-bold font-arabic animate-pulse">
            جاري الانتقال للسؤال التالي...
          </div>
        )}

      </div>

    </div>
  );
};