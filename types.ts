export enum Category {
  MascNoun = "Nom Masculin",
  FemNoun = "Nom Féminin",
  Sport = "Sport",
  Equipment = "Équipement",
  Place = "Lieu",
  Verb = "Verbe",
  Adjective = "Adj/Exp"
}

export interface VocabularyWord {
  id: string;
  french: string;
  arabic: string;
  category: Category;
}

export enum AppState {
  START = 'START',
  QUIZ = 'QUIZ',
  SUMMARY = 'SUMMARY',
  LOADING = 'LOADING',
  DASHBOARD = 'DASHBOARD'
}

export enum QuizMode {
  MEANING = 'MEANING',
  GENDER = 'GENDER'
}

export interface QuizStats {
  total: number;
  correct: number;
  wrong: number;
  mistakes: VocabularyWord[];
}

export interface SessionState {
  sessionId: string; 
  quizQueue: VocabularyWord[];
  currentIndex: number;
  mistakes: VocabularyWord[];
  correctCount: number;
  wordResults: { id: string; french: string; isCorrect: boolean }[]; 
  timestamp: number;
  mode: QuizMode; // New field to track which mode we are saving
}