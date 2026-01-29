import React, { useState, useCallback } from 'react';
import { AppState, VocabularyWord, QuizStats, SessionState, QuizMode, Category } from './types';
import { vocabList } from './data';
import { shuffleArray } from './utils';
import { StartScreen } from './components/StartScreen';
import { QuizScreen } from './components/QuizScreen';
import { SummaryScreen } from './components/SummaryScreen';
import { StatsDashboard } from './components/StatsDashboard';
import { 
  saveSessionToCloud, 
  loadSessionFromCloud, 
  uploadSessionStats,
  fetchDashboardData,
  getSessionId,
  WordResult,
  DashboardData
} from './services/cloud';
import { Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.START);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  
  // State
  const [quizMode, setQuizMode] = useState<QuizMode>(QuizMode.MEANING);
  const [quizQueue, setQuizQueue] = useState<VocabularyWord[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mistakes, setMistakes] = useState<VocabularyWord[]>([]);
  const [correctCount, setCorrectCount] = useState(0);
  const [wordResults, setWordResults] = useState<WordResult[]>([]);
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);

  // 1. Logic to Start
  const initiateSession = async (mode: QuizMode) => {
    setQuizMode(mode);
    setAppState(AppState.LOADING);
    setLoadingMessage('جاري البحث عن تدريب سابق...');

    try {
      const savedSession = await loadSessionFromCloud(mode);

      // Smart Resume Logic:
      // Only ask to resume if the session is strictly "In Progress"
      // Not at start (index 0) and not finished (index == length)
      if (savedSession && savedSession.currentIndex > 0 && savedSession.currentIndex < savedSession.quizQueue.length) {
        if (window.confirm(`لقينا تدريب ${mode === QuizMode.MEANING ? 'معاني' : 'مذكر/مؤنث'} سابق محفوظ (وصلت للكلمة ${savedSession.currentIndex + 1}). تحب تكمله؟`)) {
          resumeSession(savedSession);
          return;
        }
      }
      
      // If no valid session or user cancelled, start fresh
      startFreshSession(mode);

    } catch (error) {
      console.error("Error during initialization:", error);
      startFreshSession(mode);
    }
  };

  const startFreshSession = (mode: QuizMode) => {
    let listToQuiz = vocabList;
    
    // Filter for Gender Mode: Only nouns (Masc/Fem/Sport/Equip/Place)
    // Exclude Verbs and Adjectives
    if (mode === QuizMode.GENDER) {
      listToQuiz = vocabList.filter(w => 
        w.category !== Category.Verb && 
        w.category !== Category.Adjective
      );
    }

    const shuffled = shuffleArray(listToQuiz);
    setQuizQueue(shuffled);
    setCurrentIndex(0);
    setMistakes([]);
    setCorrectCount(0);
    setWordResults([]); 
    setAppState(AppState.QUIZ);
  };

  const resumeSession = (session: SessionState) => {
    setQuizQueue(session.quizQueue);
    setCurrentIndex(session.currentIndex);
    setMistakes(session.mistakes);
    setCorrectCount(session.correctCount);
    setWordResults(session.wordResults || []); 
    setQuizMode(session.mode || QuizMode.MEANING);
    setAppState(AppState.QUIZ);
  };

  // 2. Logic to Exit and Save
  const handleExitAndSave = async () => {
    setLoadingMessage('جاري حفظ التقدم...');
    
    const sessionData: SessionState = {
      sessionId: getSessionId(quizMode),
      quizQueue,
      currentIndex,
      mistakes,
      correctCount,
      wordResults,
      timestamp: Date.now(),
      mode: quizMode
    };

    await saveSessionToCloud(sessionData);
    setAppState(AppState.START);
  };

  // 3. Retry only mistakes
  const retryMistakes = useCallback(() => {
    const shuffledMistakes = shuffleArray(mistakes);
    setQuizQueue(shuffledMistakes);
    setCurrentIndex(0);
    setMistakes([]); 
    setCorrectCount(0);
    setAppState(AppState.QUIZ);
  }, [mistakes]);

  // 4. Handle Answer
  const handleResult = (isCorrect: boolean) => {
    const currentWord = quizQueue[currentIndex];

    const result: WordResult = {
      id: currentWord.id,
      french: currentWord.french,
      isCorrect: isCorrect
    };
    setWordResults(prev => [...prev, result]);

    if (isCorrect) setCorrectCount(prev => prev + 1);
    else setMistakes(prev => [...prev, currentWord]);

    if (currentIndex < quizQueue.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      finishSession([...mistakes, ...(isCorrect ? [] : [currentWord])], isCorrect ? correctCount + 1 : correctCount, [...wordResults, result]);
    }
  };

  const finishSession = (finalMistakes: VocabularyWord[], finalCorrect: number, finalResults: WordResult[]) => {
    setAppState(AppState.SUMMARY);
    
    uploadSessionStats(
      quizQueue.length,
      finalCorrect,
      finalMistakes.length,
      finalResults,
      quizMode
    );
  };

  // 5. Open Dashboard
  const handleOpenStats = async () => {
    setAppState(AppState.LOADING);
    setLoadingMessage('جاري تحميل الإحصائيات...');
    // Default to MEANING stats initially
    const data = await fetchDashboardData(QuizMode.MEANING);
    setDashboardData(data);
    setAppState(AppState.DASHBOARD);
  };

  // Render Logic
  const renderContent = () => {
    switch (appState) {
      case AppState.LOADING:
        return (
          <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center p-4">
            <Loader2 className="w-12 h-12 text-brand-600 animate-spin mb-4" />
            <p className="text-xl font-bold text-gray-700 font-arabic">{loadingMessage}</p>
          </div>
        );

      case AppState.START:
        return (
          <StartScreen 
            onStart={initiateSession} 
            onOpenStats={handleOpenStats}
            totalWords={vocabList.length} 
          />
        );
      
      case AppState.DASHBOARD:
        return (
          <StatsDashboard 
            initialData={dashboardData} 
            onBack={() => setAppState(AppState.START)} 
          />
        );

      case AppState.QUIZ:
        if (quizQueue.length === 0) return null;
        return (
          <QuizScreen 
            key={quizQueue[currentIndex].id}
            word={quizQueue[currentIndex]}
            currentIndex={currentIndex}
            total={quizQueue.length}
            mode={quizMode}
            onResult={handleResult}
            onExit={handleExitAndSave}
          />
        );

      case AppState.SUMMARY:
        const stats: QuizStats = {
          total: quizQueue.length,
          correct: correctCount,
          wrong: mistakes.length,
          mistakes: mistakes
        };
        return (
          <SummaryScreen 
            stats={stats}
            onRetryMistakes={retryMistakes}
            onRestartFull={() => startFreshSession(quizMode)}
          />
        );
      
      default:
        return <div>Error</div>;
    }
  };

  return (
    <div className="font-sans text-slate-800 antialiased selection:bg-brand-200">
      {renderContent()}
    </div>
  );
};

export default App;