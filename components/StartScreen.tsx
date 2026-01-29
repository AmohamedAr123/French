import React from 'react';
import { BookOpen, Zap, BarChart2, MessageCircleQuestion, Scale } from 'lucide-react';
import { QuizMode } from '../types';

interface StartScreenProps {
  onStart: (mode: QuizMode) => void;
  onOpenStats: () => void;
  totalWords: number;
}

export const StartScreen: React.FC<StartScreenProps> = ({ 
  onStart, 
  onOpenStats,
  totalWords,
}) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center bg-gradient-to-br from-brand-50 to-brand-100 relative">
      
      {/* Stats Button */}
      <button 
        onClick={onOpenStats}
        className="absolute top-6 left-6 p-3 bg-white/60 hover:bg-white rounded-xl transition flex gap-2 items-center text-brand-700 shadow-sm"
      >
        <BarChart2 className="w-6 h-6" />
        <span className="font-bold font-arabic hidden md:block">الإحصائيات</span>
      </button>

      <div className="bg-white p-8 rounded-3xl shadow-xl max-w-lg w-full border border-brand-100">
        <div className="flex justify-center mb-6">
          <div className="bg-brand-100 p-4 rounded-full">
            <BookOpen className="w-12 h-12 text-brand-600" />
          </div>
        </div>
        
        <h1 className="text-3xl font-bold text-gray-800 mb-2 font-arabic">
          مراجعة كلمات الفرنساوي
        </h1>
        <h2 className="text-xl text-brand-600 font-semibold mb-6">Unit 1 - Lesson 1</h2>
        
        <div className="bg-brand-50 rounded-xl p-3 mb-8 flex items-center justify-center gap-3">
          <Zap className="w-5 h-5 text-yellow-500 fill-yellow-500" />
          <span className="text-gray-700 font-bold font-arabic">{totalWords} كلمة في الوحدة</span>
        </div>

        <p className="text-gray-600 font-bold mb-4 font-arabic">اختار نوع الاختبار:</p>

        <div className="space-y-4 font-arabic">
          
          {/* Meaning Mode */}
          <button 
            onClick={() => onStart(QuizMode.MEANING)}
            className="w-full bg-white border-2 border-brand-100 hover:border-brand-500 hover:bg-brand-50 p-4 rounded-2xl transition group flex items-center gap-4 text-right"
          >
            <div className="bg-brand-100 p-3 rounded-xl group-hover:bg-brand-500 transition">
              <MessageCircleQuestion className="w-6 h-6 text-brand-600 group-hover:text-white" />
            </div>
            <div>
              <div className="font-bold text-gray-800 text-lg">اختبار المعاني</div>
              <div className="text-gray-500 text-sm">أنا هقولك الكلمة وأنت تخمن معناها بالعربي</div>
            </div>
          </button>

          {/* Gender Mode */}
          <button 
            onClick={() => onStart(QuizMode.GENDER)}
            className="w-full bg-white border-2 border-purple-100 hover:border-purple-500 hover:bg-purple-50 p-4 rounded-2xl transition group flex items-center gap-4 text-right"
          >
            <div className="bg-purple-100 p-3 rounded-xl group-hover:bg-purple-500 transition">
              <Scale className="w-6 h-6 text-purple-600 group-hover:text-white" />
            </div>
            <div>
              <div className="font-bold text-gray-800 text-lg">مذكر ولا مؤنث؟</div>
              <div className="text-gray-500 text-sm">هجيبلك الاسم (من غير un/une) وأنت تقول نوعه</div>
            </div>
          </button>

        </div>
      </div>
    </div>
  );
};