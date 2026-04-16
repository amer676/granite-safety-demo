import { useState } from 'react';
import { courseData } from '../data/courseData';
import { ChevronLeft, ChevronRight, Award, RotateCcw } from 'lucide-react';

interface FinalAssessmentProps {
  savedAnswers: Record<number, number>;
  onAnswer: (questionIndex: number, optionIndex: number) => void;
  onSubmit: (score: number) => void;
  submitted: boolean;
  score: number | null;
  onRetake: () => void;
}

export function FinalAssessment({ savedAnswers, onAnswer, onSubmit, submitted, score, onRetake }: FinalAssessmentProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const questions = courseData.finalAssessment;
  const totalQuestions = questions.length;
  const answeredCount = Object.keys(savedAnswers).length;

  if (submitted && score !== null) {
    const passed = score >= 70;
    const correct = Math.round((score / 100) * totalQuestions);

    return (
      <div className="max-w-2xl mx-auto text-center">
        <div className={`p-12 rounded-2xl ${passed ? 'bg-gradient-to-br from-success/10 to-primary/5 border-2 border-success/20' : 'bg-gradient-to-br from-danger/10 to-primary/5 border-2 border-danger/20'}`}>
          {passed ? (
            <>
              <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-6">
                <Award className="w-10 h-10 text-success" />
              </div>
              <h2 className="text-3xl font-heading font-bold mb-2">Course Complete</h2>
              <div className="text-5xl font-mono font-bold text-success mb-2">{score}%</div>
              <p className="text-text-light mb-2">{correct} of {totalQuestions} Correct</p>
              <div className="inline-block px-4 py-1.5 rounded-full bg-success/20 text-success text-sm font-medium mb-6">
                OSHA 1926 Subpart K Compliant
              </div>

              <div className="bg-white rounded-xl p-8 border border-border mt-6 text-left">
                <div className="text-center mb-6">
                  <div className="text-xs text-text-muted uppercase tracking-wider mb-1">Certificate of Completion</div>
                  <div className="w-12 h-0.5 bg-primary mx-auto" />
                </div>
                <div className="text-center space-y-2">
                  <p className="text-sm text-text-muted">This certifies that</p>
                  <p className="text-xl font-heading font-bold">[Your Name]</p>
                  <p className="text-sm text-text-muted">has successfully completed</p>
                  <p className="text-lg font-heading font-medium">Electrical Safety for Construction</p>
                  <p className="text-sm text-text-light">OSHA 29 CFR 1926 Subpart K</p>
                  <div className="flex justify-center gap-6 pt-4 text-xs text-text-muted">
                    <span>Score: {score}%</span>
                    <span>Date: {new Date().toLocaleDateString()}</span>
                    <span>Expires: {new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="mt-6 flex justify-center">
                  <button className="px-6 py-2.5 rounded-lg bg-primary text-white font-medium text-sm hover:bg-primary-dark transition-colors">
                    Download Certificate (PDF)
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="w-20 h-20 rounded-full bg-danger/20 flex items-center justify-center mx-auto mb-6">
                <RotateCcw className="w-10 h-10 text-danger" />
              </div>
              <h2 className="text-3xl font-heading font-bold mb-2">Not quite — let's review</h2>
              <div className="text-5xl font-mono font-bold text-danger mb-2">{score}%</div>
              <p className="text-text-light mb-1">{correct} of {totalQuestions} Correct</p>
              <p className="text-sm text-text-muted mb-6">Need 70% to pass. No limit on retakes.</p>

              <button
                onClick={onRetake}
                className="px-8 py-3 rounded-xl bg-primary text-white font-medium hover:bg-primary-dark transition-colors"
              >
                Retake Assessment
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  const q = questions[currentQuestion];
  const selectedOption = savedAnswers[currentQuestion];

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-heading font-bold">Final Assessment</h2>
        <span className="text-sm text-text-muted">{answeredCount} of {totalQuestions} answered</span>
      </div>

      {/* Progress dots */}
      <div className="flex gap-1.5 mb-8 flex-wrap">
        {questions.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentQuestion(i)}
            className={`w-7 h-7 rounded-lg text-xs font-medium transition-colors
              ${i === currentQuestion ? 'bg-primary text-white' :
                savedAnswers[i] !== undefined ? 'bg-primary/20 text-primary' : 'bg-border text-text-muted'}`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* Question */}
      <div className="p-8 rounded-xl bg-white border border-border">
        <div className="text-xs text-text-muted mb-1">Question {currentQuestion + 1} of {totalQuestions}</div>
        <p className="text-xl font-medium mb-6">{q.question}</p>

        <div className="space-y-3">
          {q.options.map((opt, oIndex) => (
            <button
              key={oIndex}
              onClick={() => onAnswer(currentQuestion, oIndex)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all
                ${selectedOption === oIndex ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/30'}`}
            >
              <div className="flex items-center gap-3">
                <span className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-medium
                  ${selectedOption === oIndex ? 'border-primary text-primary bg-primary/10' : 'border-text-muted text-text-muted'}`}>
                  {String.fromCharCode(65 + oIndex)}
                </span>
                <span>{opt.text}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-6">
        <button
          onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
          disabled={currentQuestion === 0}
          className="flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium text-text-light hover:text-text disabled:opacity-30 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Previous
        </button>

        {currentQuestion < totalQuestions - 1 ? (
          <button
            onClick={() => setCurrentQuestion(prev => Math.min(totalQuestions - 1, prev + 1))}
            className="flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium text-text-light hover:text-text transition-colors"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        ) : answeredCount === totalQuestions ? (
          <button
            onClick={() => {
              // Calculate score
              let correct = 0;
              questions.forEach((q, i) => {
                if (q.options[savedAnswers[i]]?.isCorrect) correct++;
              });
              const pct = Math.round((correct / totalQuestions) * 100);
              onSubmit(pct);
            }}
            className="px-8 py-3 rounded-xl bg-primary text-white font-medium hover:bg-primary-dark transition-colors"
          >
            Submit Assessment
          </button>
        ) : (
          <div className="text-xs text-text-muted">
            Answer all {totalQuestions} questions to submit
          </div>
        )}
      </div>
    </div>
  );
}
