import { useState, useCallback } from 'react';

interface CourseProgress {
  completedScreens: Set<string>;
  quizAnswers: Record<string, Record<number, number>>; // screenId -> questionIndex -> selectedOptionIndex
  finalAssessmentAnswers: Record<number, number>;
  finalAssessmentSubmitted: boolean;
  finalAssessmentScore: number | null;
}

const STORAGE_KEY = 'granite-safety-progress';

function loadProgress(): CourseProgress {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        ...parsed,
        completedScreens: new Set(parsed.completedScreens || []),
      };
    }
  } catch {}
  return {
    completedScreens: new Set(),
    quizAnswers: {},
    finalAssessmentAnswers: {},
    finalAssessmentSubmitted: false,
    finalAssessmentScore: null,
  };
}

function saveProgress(progress: CourseProgress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    ...progress,
    completedScreens: Array.from(progress.completedScreens),
  }));
}

export function useCourseProgress() {
  const [progress, setProgress] = useState<CourseProgress>(loadProgress);

  const markScreenComplete = useCallback((screenId: string) => {
    setProgress(prev => {
      const next = {
        ...prev,
        completedScreens: new Set([...prev.completedScreens, screenId]),
      };
      saveProgress(next);
      return next;
    });
  }, []);

  const saveQuizAnswer = useCallback((screenId: string, questionIndex: number, optionIndex: number) => {
    setProgress(prev => {
      const next = {
        ...prev,
        quizAnswers: {
          ...prev.quizAnswers,
          [screenId]: {
            ...(prev.quizAnswers[screenId] || {}),
            [questionIndex]: optionIndex,
          },
        },
      };
      saveProgress(next);
      return next;
    });
  }, []);

  const saveFinalAnswer = useCallback((questionIndex: number, optionIndex: number) => {
    setProgress(prev => {
      const next = {
        ...prev,
        finalAssessmentAnswers: {
          ...prev.finalAssessmentAnswers,
          [questionIndex]: optionIndex,
        },
      };
      saveProgress(next);
      return next;
    });
  }, []);

  const submitFinalAssessment = useCallback((score: number) => {
    setProgress(prev => {
      const next = {
        ...prev,
        finalAssessmentSubmitted: true,
        finalAssessmentScore: score,
      };
      saveProgress(next);
      return next;
    });
  }, []);

  const resetProgress = useCallback(() => {
    const fresh: CourseProgress = {
      completedScreens: new Set(),
      quizAnswers: {},
      finalAssessmentAnswers: {},
      finalAssessmentSubmitted: false,
      finalAssessmentScore: null,
    };
    saveProgress(fresh);
    setProgress(fresh);
  }, []);

  return {
    progress,
    markScreenComplete,
    saveQuizAnswer,
    saveFinalAnswer,
    submitFinalAssessment,
    resetProgress,
    isScreenComplete: (id: string) => progress.completedScreens.has(id),
  };
}
