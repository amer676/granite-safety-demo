import type { Screen } from '../data/courseData';
import { VideoPlaceholder } from './VideoPlaceholder';
import { QuizComponent } from './QuizComponent';
import { StatCardRow } from './StatCard';

interface ScreenRendererProps {
  screen: Screen;
  sectionTitle?: string;
  onComplete: () => void;
  onQuizAnswer: (questionIndex: number, optionIndex: number) => void;
  savedQuizAnswers?: Record<number, number>;
}

export function ScreenRenderer({ screen, sectionTitle, onComplete, onQuizAnswer, savedQuizAnswers }: ScreenRendererProps) {
  // Welcome screen
  if (screen.type === 'welcome') {
    return (
      <div className="min-h-full flex flex-col">
        {/* Hero */}
        <div className="relative bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] text-white rounded-2xl overflow-hidden p-12 md:p-16">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(239,159,39,0.3) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(239,159,39,0.1) 0%, transparent 50%)'
            }} />
          </div>
          <div className="relative z-10 max-w-2xl">
            <div className="text-primary text-sm font-medium tracking-wider uppercase mb-4">Granite Safety Training</div>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 leading-tight">{screen.heading}</h1>
            <p className="text-white/70 text-lg mb-8">{screen.body}</p>

            {screen.statCards && (
              <div className="flex flex-wrap gap-3 mb-8">
                {screen.statCards.map((card, i) => (
                  <div key={i} className="px-4 py-2 rounded-full bg-white/10 text-sm flex items-center gap-2">
                    <span>{card.value}</span>
                    <span className="text-white/60">{card.label}</span>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={onComplete}
              className="px-8 py-3.5 bg-primary hover:bg-primary-dark text-white rounded-xl font-medium text-lg transition-colors"
            >
              Begin Course →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Quiz screen
  if (screen.type === 'quiz' && screen.quizQuestions) {
    return (
      <div className="max-w-3xl mx-auto">
        {sectionTitle && (
          <div className="text-xs text-text-muted uppercase tracking-wider mb-2">{sectionTitle}</div>
        )}
        <h2 className="text-2xl md:text-3xl font-heading mb-8">{screen.title}</h2>
        <QuizComponent
          questions={screen.quizQuestions}
          label={screen.quizLabel}
          isGraded={screen.isGraded}
          savedAnswers={savedQuizAnswers}
          onAnswer={onQuizAnswer}
          onAllAnswered={onComplete}
        />
      </div>
    );
  }

  // Video screen
  if (screen.type === 'video') {
    return (
      <div className="max-w-4xl mx-auto">
        {sectionTitle && (
          <div className="text-xs text-text-muted uppercase tracking-wider mb-2">{sectionTitle}</div>
        )}
        <h2 className="text-2xl md:text-3xl font-heading mb-6">{screen.heading}</h2>
        <VideoPlaceholder
          duration={screen.videoDuration || '~60s'}
          description={screen.videoDescription || ''}
          narration={screen.videoNarration}
          onComplete={onComplete}
        />
      </div>
    );
  }

  // Slide / stat / default screen
  return (
    <div className="max-w-4xl mx-auto">
      {sectionTitle && (
        <div className="text-xs text-text-muted uppercase tracking-wider mb-2">{sectionTitle}</div>
      )}
      {screen.heading && (
        <h2 className="text-2xl md:text-3xl font-heading mb-6">{screen.heading}</h2>
      )}

      {screen.bodyHtml && (
        <div
          className="prose prose-lg max-w-none mb-8"
          dangerouslySetInnerHTML={{ __html: screen.bodyHtml }}
        />
      )}

      {screen.body && !screen.bodyHtml && (
        <div className="text-text-light leading-relaxed mb-8 whitespace-pre-line">{screen.body}</div>
      )}

      {screen.statCards && screen.statCards.length > 0 && (
        <div className="mt-8">
          <StatCardRow cards={screen.statCards} />
        </div>
      )}

      {/* Auto-mark slides as completable once viewed */}
      {(screen.type === 'slide' || screen.type === 'stat') && (
        <div className="mt-8 flex justify-end">
          <button
            onClick={onComplete}
            className="text-sm text-text-muted hover:text-primary transition-colors"
          >
            Mark as read ✓
          </button>
        </div>
      )}
    </div>
  );
}
