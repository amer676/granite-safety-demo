import { CheckCircle, Lock, ChevronDown, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { courseData } from '../data/courseData';

interface SidebarProps {
  currentSectionIndex: number;
  currentScreenIndex: number;
  completedScreens: Set<string>;
  onNavigate: (sectionIndex: number, screenIndex: number) => void;
}

export function Sidebar({ currentSectionIndex, currentScreenIndex, completedScreens, onNavigate }: SidebarProps) {
  const [expandedSections, setExpandedSections] = useState<Set<number>>(new Set([currentSectionIndex]));

  const toggleSection = (index: number) => {
    setExpandedSections(prev => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const isSectionAccessible = (sectionIndex: number) => {
    if (sectionIndex === 0) return true;
    // Check if all screens in previous section are complete
    const prevSection = courseData.sections[sectionIndex - 1];
    return prevSection.screens.every(s => completedScreens.has(s.id));
  };

  const isSectionComplete = (sectionIndex: number) => {
    return courseData.sections[sectionIndex].screens.every(s => completedScreens.has(s.id));
  };

  return (
    <aside className="w-72 bg-bg-sidebar border-r border-border flex flex-col h-full overflow-hidden">
      {/* Logo */}
      <div className="p-5 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-white font-bold text-sm">G</span>
          </div>
          <div>
            <div className="font-heading font-semibold text-sm">Granite Safety</div>
            <div className="text-xs text-text-muted">Training Platform</div>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="px-5 py-3 border-b border-border">
        <div className="flex justify-between text-xs text-text-muted mb-1.5">
          <span>Course Progress</span>
          <span>{completedScreens.size} / {courseData.sections.reduce((a, s) => a + s.screens.length, 0)}</span>
        </div>
        <div className="h-1.5 bg-border rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${(completedScreens.size / courseData.sections.reduce((a, s) => a + s.screens.length, 0)) * 100}%` }}
          />
        </div>
      </div>

      {/* Section list */}
      <nav className="flex-1 overflow-y-auto py-2">
        {courseData.sections.map((section, si) => {
          const accessible = isSectionAccessible(si);
          const complete = isSectionComplete(si);
          const isExpanded = expandedSections.has(si);
          const isCurrent = si === currentSectionIndex;

          return (
            <div key={section.id} className="mb-0.5">
              <button
                onClick={() => accessible && toggleSection(si)}
                className={`w-full flex items-center gap-2 px-5 py-2.5 text-left text-sm transition-colors
                  ${isCurrent ? 'bg-primary/10 text-text font-medium' : accessible ? 'hover:bg-border/50 text-text' : 'text-text-muted cursor-not-allowed'}`}
              >
                <span className="text-base shrink-0">{section.icon}</span>
                <span className="flex-1 truncate">{section.shortTitle}</span>
                {complete && <CheckCircle className="w-4 h-4 text-success shrink-0" />}
                {!accessible && <Lock className="w-3.5 h-3.5 text-text-muted shrink-0" />}
                {accessible && !complete && (
                  isExpanded ? <ChevronDown className="w-3.5 h-3.5 text-text-muted shrink-0" /> : <ChevronRight className="w-3.5 h-3.5 text-text-muted shrink-0" />
                )}
              </button>

              {isExpanded && accessible && (
                <div className="ml-7 border-l border-border">
                  {section.screens.map((screen, sci) => {
                    const isActive = si === currentSectionIndex && sci === currentScreenIndex;
                    const isComplete = completedScreens.has(screen.id);

                    return (
                      <button
                        key={screen.id}
                        onClick={() => onNavigate(si, sci)}
                        className={`w-full flex items-center gap-2 pl-4 pr-5 py-1.5 text-left text-xs transition-colors
                          ${isActive ? 'text-primary font-medium bg-primary/5' : isComplete ? 'text-text-light hover:text-text' : 'text-text-muted hover:text-text-light'}`}
                      >
                        {isComplete ? (
                          <CheckCircle className="w-3 h-3 text-success shrink-0" />
                        ) : isActive ? (
                          <div className="w-3 h-3 rounded-full border-2 border-primary shrink-0">
                            <div className="w-1 h-1 rounded-full bg-primary m-auto mt-[2px]" />
                          </div>
                        ) : (
                          <div className="w-3 h-3 rounded-full border border-text-muted shrink-0" />
                        )}
                        <span className="truncate">{screen.title}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {/* Final Assessment link */}
        <div className="mt-2 border-t border-border pt-2">
          <button
            onClick={() => {
              const allComplete = courseData.sections.every(s => s.screens.every(sc => completedScreens.has(sc.id)));
              if (allComplete) onNavigate(-1, 0); // -1 signals final assessment
            }}
            className={`w-full flex items-center gap-2 px-5 py-2.5 text-left text-sm
              ${courseData.sections.every(s => s.screens.every(sc => completedScreens.has(sc.id)))
                ? 'text-primary font-medium hover:bg-primary/5'
                : 'text-text-muted cursor-not-allowed'}`}
          >
            <span className="text-base">🏆</span>
            <span className="flex-1">Final Assessment</span>
            {!courseData.sections.every(s => s.screens.every(sc => completedScreens.has(sc.id))) && (
              <Lock className="w-3.5 h-3.5 text-text-muted" />
            )}
          </button>
        </div>
      </nav>
    </aside>
  );
}
