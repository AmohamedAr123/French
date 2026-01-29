import React, { useState, useEffect } from 'react';
import { DashboardData, fetchDashboardData } from '../services/cloud';
import { ArrowLeft, TrendingUp, AlertTriangle, CheckCircle, Scale, MessageCircleQuestion, Loader2 } from 'lucide-react';
import { QuizMode } from '../types';

interface StatsDashboardProps {
  initialData: DashboardData | null; // Data passed from App, likely just Meaning data initially
  onBack: () => void;
}

export const StatsDashboard: React.FC<StatsDashboardProps> = ({ initialData, onBack }) => {
  const [activeMode, setActiveMode] = useState<QuizMode>(QuizMode.MEANING);
  const [data, setData] = useState<DashboardData | null>(initialData);
  const [loading, setLoading] = useState(false);

  // Fetch data when tab changes
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const newData = await fetchDashboardData(activeMode);
      setData(newData);
      setLoading(false);
    };
    load();
  }, [activeMode]);

  if (loading && !data) return <div className="min-h-screen flex items-center justify-center bg-gray-50"><Loader2 className="w-8 h-8 animate-spin text-brand-500" /></div>;
  
  // Render placeholder if really no data
  if (!data && !loading) return <div className="text-center p-10 font-arabic">لا توجد بيانات، تأكد من الاتصال بالإنترنت.</div>;
  if (!data) return null;

  const { overview, words } = data;

  const weakestWords = [...words]
    .filter(w => w.total > 0)
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, 5);

  const chartHeight = 100;
  const chartWidth = 300;
  const historyPoints = overview.history.map((h, i, arr) => {
    const x = (i / (arr.length - 1 || 1)) * chartWidth;
    const y = chartHeight - (h.score / 100) * chartHeight;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-arabic overflow-y-auto" dir="rtl">
      
      {/* Header */}
      <div className="max-w-4xl mx-auto flex items-center justify-between mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">لوحة التحكم والأداء</h1>
        <button onClick={onBack} className="bg-white p-2 rounded-xl shadow-sm border border-gray-200 hover:bg-gray-100">
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
      </div>

      <div className="max-w-4xl mx-auto space-y-6">

        {/* Tabs */}
        <div className="flex p-1 bg-gray-200 rounded-xl">
          <button 
            onClick={() => setActiveMode(QuizMode.MEANING)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition ${activeMode === QuizMode.MEANING ? 'bg-white text-brand-600 shadow-sm' : 'text-gray-500 hover:bg-gray-200/50'}`}
          >
            <MessageCircleQuestion className="w-5 h-5" />
            <span>المعاني</span>
          </button>
          <button 
            onClick={() => setActiveMode(QuizMode.GENDER)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition ${activeMode === QuizMode.GENDER ? 'bg-white text-purple-600 shadow-sm' : 'text-gray-500 hover:bg-gray-200/50'}`}
          >
            <Scale className="w-5 h-5" />
            <span>المذكر والمؤنث</span>
          </button>
        </div>

        {loading ? (
           <div className="py-20 flex justify-center"><Loader2 className="w-8 h-8 animate-spin text-gray-400" /></div>
        ) : (
          <>
            {/* Top Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Average Score Card */}
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between h-48">
                <div>
                  <div className={`flex items-center gap-2 mb-2 ${activeMode === QuizMode.GENDER ? 'text-purple-600' : 'text-brand-600'}`}>
                    <TrendingUp className="w-5 h-5" />
                    <span className="font-bold">متوسط الدرجات</span>
                  </div>
                  <div className="text-5xl font-bold text-gray-800">{overview.averageScore}%</div>
                  <div className="text-gray-500 text-sm mt-1">من إجمالي {overview.totalSessions} جلسة تدريب</div>
                </div>
                
                {/* Mini Sparkline */}
                {overview.history.length > 1 && (
                  <div className="w-full h-16 relative mt-4">
                    <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-full overflow-visible">
                      <polyline 
                        fill="none" 
                        stroke={activeMode === QuizMode.GENDER ? "#9333ea" : "#0ea5e9"} 
                        strokeWidth="3" 
                        points={historyPoints} 
                        className="drop-shadow-md"
                      />
                      {overview.history.map((h, i, arr) => {
                          const x = (i / (arr.length - 1 || 1)) * chartWidth;
                          const y = chartHeight - (h.score / 100) * chartHeight;
                          return <circle key={i} cx={x} cy={y} r="4" fill="white" stroke={activeMode === QuizMode.GENDER ? "#9333ea" : "#0ea5e9"} strokeWidth="2" />
                      })}
                    </svg>
                  </div>
                )}
              </div>

              {/* Weakest Words Card */}
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 h-full">
                <div className="flex items-center gap-2 text-red-500 mb-4">
                  <AlertTriangle className="w-5 h-5" />
                  <span className="font-bold">أكثر كلمات بتغلط فيها</span>
                </div>
                <div className="space-y-3">
                  {weakestWords.length === 0 ? (
                    <p className="text-gray-400 text-sm">لسه مفيش بيانات كفاية</p>
                  ) : (
                    weakestWords.map(w => (
                      <div key={w.id} className="flex flex-col">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-bold text-gray-700">{w.french}</span>
                          <span className="text-red-500 font-bold">{w.accuracy}% صح</span>
                        </div>
                        <div className="w-full bg-red-100 h-2 rounded-full overflow-hidden">
                          <div className="bg-red-500 h-full rounded-full" style={{ width: `${w.accuracy}%` }} />
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Full Word List Stats */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  تفاصيل أداء الكلمات
                </h2>
              </div>
              <div className="max-h-96 overflow-y-auto p-4">
                {words.length === 0 ? (
                  <div className="text-center text-gray-400 py-8">لسه مفيش بيانات مسجلة</div>
                ) : (
                  <table className="w-full text-sm md:text-base">
                    <thead className="text-gray-500 border-b border-gray-200">
                      <tr>
                        <th className="pb-3 text-right">الكلمة</th>
                        <th className="pb-3 text-center">مرات التدريب</th>
                        <th className="pb-3 text-center">صح</th>
                        <th className="pb-3 text-center">غلط</th>
                        <th className="pb-3 text-left pl-2">الدقة</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {words.sort((a,b) => a.accuracy - b.accuracy).map(word => (
                        <tr key={word.id} className="group hover:bg-gray-50 transition">
                          <td className="py-3 font-bold text-gray-800 dir-ltr text-left" dir="ltr">{word.french}</td>
                          <td className="py-3 text-center text-gray-600">{word.total}</td>
                          <td className="py-3 text-center text-green-600 font-bold bg-green-50/50 rounded-lg">{word.correct}</td>
                          <td className="py-3 text-center text-red-500 font-bold bg-red-50/50 rounded-lg">{word.wrong}</td>
                          <td className="py-3 pl-2">
                            <div className="flex items-center gap-2 justify-end">
                              <span className={`text-xs font-bold ${word.accuracy >= 80 ? 'text-green-600' : word.accuracy >= 50 ? 'text-yellow-600' : 'text-red-600'}`}>
                                {word.accuracy}%
                              </span>
                              <div className="w-16 md:w-24 bg-gray-200 h-2 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full rounded-full ${word.accuracy >= 80 ? 'bg-green-500' : word.accuracy >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`} 
                                  style={{ width: `${word.accuracy}%` }} 
                                />
                              </div>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};