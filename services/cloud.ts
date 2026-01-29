import { SessionState, QuizMode } from '../types';

// The ID used for this specific lesson.
// STRICT FIX: Explicitly map modes to IDs to prevent any format mismatch.
export const getSessionId = (mode: QuizMode): string => {
  let id = 'unit1_lesson1_MEANING';
  if (mode === QuizMode.GENDER) {
    id = 'unit1_lesson1_GENDER';
  }
  return id.trim(); // Just in case, though hardcoded strings are usually safe.
};

// HARDCODED URL - Make sure this matches your deployed script URL!
export const DEFAULT_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxjWui96z-T2MWLgkRx7u-Qna_bkccQg2G4-cY5YKfddHOi_OCS6yN3Wj3dpmap6kM/exec';

export interface WordResult {
  id: string;
  french: string;
  isCorrect: boolean;
}

export interface DashboardData {
  overview: {
    totalSessions: number;
    averageScore: number;
    history: { date: string, score: number }[];
  };
  words: {
    id: string;
    french: string;
    correct: number;
    wrong: number;
    total: number;
    accuracy: number;
  }[];
}

export const saveSessionToCloud = async (sessionData: SessionState): Promise<boolean> => {
  const cleanId = getSessionId(sessionData.mode).trim();
  console.log(`Saving session to cloud (POST): [${cleanId}]`);
  
  return postData({
    action: 'save_progress',
    sessionId: cleanId, 
    data: sessionData
  });
};

// UPDATED: Now uses POST to avoid caching issues completely
export const loadSessionFromCloud = async (mode: QuizMode): Promise<SessionState | null> => {
  try {
    const cleanId = getSessionId(mode).trim();
    console.log(`Attempting to load session via POST: [${cleanId}]`);

    const response = await fetch(DEFAULT_SCRIPT_URL, {
      method: 'POST',
      redirect: 'follow',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8', 
      },
      body: JSON.stringify({
        action: 'load_progress',
        sessionId: cleanId
      })
    });
    
    if (!response.ok) {
       console.error("Cloud response not OK", response.status);
       return null;
    }

    const text = await response.text();
    
    if (text.trim().startsWith('<')) {
        console.error("Cloud Script Crashed (HTML returned):", text.substring(0, 100) + "...");
        return null;
    }

    try {
        const json = JSON.parse(text);
        if (json.status === 'success' && json.data) {
            console.log("Session loaded successfully:", json.data);
            return json.data as SessionState;
        } else if (json.status === 'not_found') {
            console.log("No previous session found on cloud for this mode.");
        }
    } catch (e) {
        console.error("Invalid JSON from Cloud:", text);
    }
    return null;
  } catch (error) {
    console.warn("Cloud Load Error:", error);
    return null;
  }
};

export const uploadSessionStats = async (
  total: number, 
  correct: number, 
  wrong: number, 
  wordResults: WordResult[],
  mode: QuizMode
): Promise<boolean> => {
  console.log("Uploading stats...", { total, correct, wrong, mode });
  return postData({
    action: 'upload_session_stats',
    total,
    correct,
    wrong,
    wordResults,
    mode
  });
};

export const fetchDashboardData = async (mode: QuizMode): Promise<DashboardData | null> => {
  try {
    // Keep Dashboard as GET for simplicity, but add timestamp
    const params = new URLSearchParams({
      action: 'get_dashboard',
      mode: mode,
      _t: Date.now().toString()
    });

    const fullUrl = `${DEFAULT_SCRIPT_URL}?${params.toString()}`;
    const response = await fetch(fullUrl);
    
    if (!response.ok) return null;

    const text = await response.text();
    if (text.trim().startsWith('<')) {
        console.error("Cloud Dashboard Error (HTML returned):", text.substring(0, 100));
        return null;
    }

    const json = JSON.parse(text);
    
    if (json.status === 'success' && json.data) {
      return json.data as DashboardData;
    }
    return null;
  } catch (error) {
    console.error("Dashboard Fetch Error", error);
    return null;
  }
};

// Helper for POST requests
async function postData(body: any): Promise<boolean> {
  try {
    // We append action to URL as well for better GAS logging support/routing if needed
    // But primarily relying on body now
    const urlWithParams = `${DEFAULT_SCRIPT_URL}`;

    const response = await fetch(urlWithParams, {
      method: 'POST',
      redirect: "follow",
      headers: {
        'Content-Type': 'text/plain;charset=utf-8', 
      },
      body: JSON.stringify(body)
    });

    if (!response.ok) {
      console.error("Post Data HTTP Error:", response.status);
      return false;
    }

    const text = await response.text();

    if (text.trim().startsWith('<')) {
        console.error("Cloud Post Error (HTML returned):", text.substring(0, 100));
        return false;
    }

    const json = JSON.parse(text);
    
    if (json.status === 'success') {
      return true;
    } else {
      console.error("Script Logic Error:", json.message);
      return false;
    }
  } catch (error) {
    console.error("Network Error in postData:", error);
    return false;
  }
}