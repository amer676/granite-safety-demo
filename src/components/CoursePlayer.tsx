import { useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Menu, X } from 'lucide-react';
import { courseData } from '../data/courseData';
import { useCourseProgress } from '../hooks/useCourseProgress';
import { Sidebar } from './Sidebar';
import { ScreenRenderer } from './ScreenRenderer';
import { FinalAssessment } from './FinalAssessment';

export function CoursePlayer() {
  const [sectionIndex, setSectionIndex] = useState(0);
  const [screenIndex, setScreenIndex] = useState(0);
  const [showFinalAssessment, setShowFinalAssessment] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const {
    progress,
    markScreenComplete,
    saveQuizAnswer,
    saveFinalAnswer,
    submitFinalAssessment,
    isScreenComplete,
  } = useCourseProgress();

  const currentSection = courseData.sections[sectionIndex];
  const currentScreen = currentSection?.screens[screenIndex];

  const flatScreens: { si: number; sci: number; id: string }[] = [];
  courseData.sections.forEach((s, si) => {
    s.screens.forEach((sc, sci) => {
      flatScreens.push({ si, sci, id: sc.id });
    });
  });

  const currentFlatIndex = flatScreens.findIndex(f => f.si === sectionIndex && f.sci === screenIndex);

  const goToScreen = useCallback((si: number, sci: number) => {
    if (si === -1) {
      setShowFinalAssessment(true);
      return;
    }
    setShowFinalAssessment(false);
    setSectionIndex(si);
    setScreenIndex(sci);
    setMobileSidebarOpen(false);
    window.scrollTo(0, 0);
  }, []);

  const goNext = useCallback(() => {
    if (showFinalAssessment) return;

    const nextFlat = currentFlatIndex + 1;
    if (nextFlat < flatScreens.length) {
      goToScreen(flatScreens[nextFlat].si, flatScreens[nextFlat].sci);
    } else {
      // Check if all sections complete, show final assessment
      const allComplete = courseData.sections.every(s => s.screens.every(sc => progress.completedScreens.has(sc.id)));
      if (allComplete) {
        setShowFinalAssessment(true);
      }
    }
  }, [currentFlatIndex, flatScreens, goToScreen, showFinalAssessment, progress.completedScreens]);

  const goPrev = useCallback(() => {
    if (showFinalAssessment) {
      const last = flatScreens[flatScreens.length - 1];
      goToScreen(last.si, last.sci);
      return;
    }
    const prevFlat = currentFlatIndex - 1;
    if (prevFlat >= 0) {
      goToScreen(flatScreens[prevFlat].si, flatScreens[prevFlat].sci);
    }
  }, [currentFlatIndex, flatScreens, goToScreen, showFinalAssessment]);

  const canGoNext = (() => {
    if (showFinalAssessment) return false;
    if (!currentScreen) return false;
    return isScreenComplete(currentScreen.id);
  })();

  const handleScreenComplete = useCallback(() => {
    if (currentScreen) {
      markScreenComplete(currentScreen.id);
    }
  }, [currentScreen, markScreenComplete]);

  const handleQuizAnswer = useCallback((questionIndex: number, optionIndex: number) => {
    if (currentScreen) {
      saveQuizAnswer(currentScreen.id, questionIndex, optionIndex);
    }
  }, [currentScreen, saveQuizAnswer]);

  return (
    <div className="flex h-screen overflow-hidden bg-bg">
      {/* Desktop sidebar */}
      <div className="hidden lg:flex">
        <Sidebar
          currentSectionIndex={sectionIndex}
          currentScreenIndex={screenIndex}
          completedScreens={progress.completedScreens}
          onNavigate={goToScreen}
        />
      </div>

      {/* Mobile sidebar overlay */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileSidebarOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-72 z-10">
            <Sidebar
              currentSectionIndex={sectionIndex}
              currentScreenIndex={screenIndex}
              completedScreens={progress.completedScreens}
              onNavigate={goToScreen}
            />
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex items-center justify-between px-6 py-3 border-b border-border bg-white">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-1.5 rounded-lg hover:bg-border/50 transition-colors"
            >
              {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="text-sm">
              {showFinalAssessment ? (
                <span className="font-medium">Final Assessment</span>
              ) : (
                <>
                  <span className="text-text-muted">{currentSection?.title}</span>
                  <span className="text-text-muted mx-2">/</span>
                  <span className="font-medium">{currentScreen?.title}</span>
                </>
              )}
            </div>
          </div>
          <div className="text-xs text-text-muted hidden sm:block">
            {progress.completedScreens.size} of {flatScreens.length} screens complete
          </div>
        </header>

        {/* Content area */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto px-6 py-8 md:px-10 md:py-12">
            {showFinalAssessment ? (
              <FinalAssessment
                savedAnswers={progress.finalAssessmentAnswers}
                onAnswer={saveFinalAnswer}
                onSubmit={submitFinalAssessment}
                submitted={progress.finalAssessmentSubmitted}
                score={progress.finalAssessmentScore}
                onRetake={() => {
                  // Reset final assessment state
                  localStorage.removeItem('granite-safety-progress');
                  window.location.reload();
                }}
              />
            ) : currentScreen ? (
              <ScreenRenderer
                screen={currentScreen}
                sectionTitle={currentSection?.title}
                onComplete={handleScreenComplete}
                onQuizAnswer={handleQuizAnswer}
                savedQuizAnswers={progress.quizAnswers[currentScreen.id]}
              />
            ) : null}
          </div>
        </main>

        {/* Bottom navigation */}
        {!showFinalAssessment && (
          <footer className="flex items-center justify-between px-6 py-3 border-t border-border bg-white">
            <button
              onClick={goPrev}
              disabled={currentFlatIndex === 0}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-text-light hover:text-text disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" /> Prev
            </button>

            <div className="hidden sm:flex items-center gap-1">
              {flatScreens.map((_, i) => (
                <div
                  key={i}
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${
                    i === currentFlatIndex ? 'bg-primary w-4' :
                    progress.completedScreens.has(flatScreens[i].id) ? 'bg-success' : 'bg-border'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={goNext}
              disabled={!canGoNext}
              className="flex items-center gap-1.5 px-5 py-2 rounded-lg text-sm font-medium bg-primary text-white hover:bg-primary-dark disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </footer>
        )}
      </div>
    </div>
  );
}
