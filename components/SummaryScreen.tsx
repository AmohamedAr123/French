import React from 'react';
import { QuizStats } from '../types';
import { RefreshCcw, Trophy, AlertCircle, Home } from 'lucide-react';

interface SummaryScreenProps {
  stats: QuizStats;
  onRetryMistakes: () => void;
  onRestartFull: () => void;
}

export const SummaryScreen: React.FC<SummaryScreenProps> = ({ stats, onRetryMistakes, onRestartFull }) => {
  const isPerfect = stats.wrong === 0;
  const percentage = Math.round((stats.correct / stats.total) * 100);

  return (
    <div className="flex flex-col items-center min-h-screen p-6 bg-gray-50 font-arabic">
      
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl p-8 border border-gray-100 mt-8">
        
        {/* Header Icon */}
        <div className="flex justify-center -mt-16 mb-6">
          <div className={`p-6 rounded-full border-4 border-white shadow-lg ${isPerfect ? 'bg-green-500' : 'bg-brand-500'}`}>
            {isPerfect ? (
              <Trophy className="w-12 h-12 text-white" />
            ) : (
              <RefreshCcw className="w-12 h-12 text-white" />
            )}
          </div>
        </div>

        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          {isPerfect ? 'ممتاز! يا بطل' : 'خلصت الجلسة!'}
        </h2>
        
        {/* BIG SCORE DISPLAY */}
        <div className="text-center mb-6">
          <div className="text-6xl font-black text-brand-600 tracking-tight">
            {percentage}%
          </div>
          <div className="text-gray-400 font-bold mt-1 text-lg">
            الدرجة: {stats.correct} من {stats.total}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-green-50 p-4 rounded-2xl border border-green-100 text-center">
            <div className="text-3xl font-bold text-green-600 mb-1">{stats.correct}</div>
            <div className="text-sm text-green-800 font-bold">إجابة صحيحة</div>
          </div>
          <div className="bg-red-50 p-4 rounded-2xl border border-red-100 text-center">
            <div className="text-3xl font-bold text-red-600 mb-1">{stats.wrong}</div>
            <div className="text-sm text-red-800 font-bold">أخطاء</div>
          </div>
        </div>

        {/* Mistakes List */}
        {!isPerfect && (
          <div className="mb-8">
            <h3 className="flex items-center gap-2 text-lg font-bold text-gray-700 mb-4">
              <AlertCircle className="w-5 h-5 text-red-500" />
              كلمات محتاجة مراجعة:
            </h3>
            <div className="bg-gray-50 rounded-xl p-2 max-h-48 overflow-y-auto border border-gray-200">
              {stats.mistakes.map((word) => (
                <div key={word.id} className="flex justify-between items-center p-3 border-b border-gray-100 last:border-0 hover:bg-white rounded-lg transition">
                  <span className="font-semibold text-gray-800">{word.french}</span>
                  <span className="text-gray-500 text-sm">{word.arabic}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="space-y-3">
          {!isPerfect && (
            <button 
              onClick={onRetryMistakes}
              className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-95"
            >
              <RefreshCcw className="w-5 h-5" />
              <span>راجع الأخطاء بس</span>
            </button>
          )}
          
          <button 
            onClick={onRestartFull}
            className={`w-full bg-white border-2 border-gray-200 hover:bg-gray-50 text-gray-700 font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 transition-transform active:scale-95 ${isPerfect ? 'bg-brand-600 text-brand-600 border-brand-200' : ''}`}
          >
            <Home className="w-5 h-5" />
            <span>ابدأ من جديد (كل الكلمات)</span>
          </button>
        </div>

      </div>
    </div>
  );
};