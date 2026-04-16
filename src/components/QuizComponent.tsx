import { useState } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';
import type { QuizQuestion } from '../data/courseData';

interface QuizComponentProps {
  questions: QuizQuestion[];
  label?: string;
  isGraded?: boolean;
  savedAnswers?: Record<number, number>;
  onAnswer: (questionIndex: number, optionIndex: number) => void;
  onAllAnswered: () => void;
}

export function QuizComponent({ questions, label, isGraded = true, savedAnswers = {}, onAnswer, onAllAnswered }: QuizComponentProps) {
  const [submitted, setSubmitted] = useState<Record<number, boolean>>({});
  const [selected, setSelected] = useState<Record<number, number>>(savedAnswers);

  const allAnswered = questions.every((_, i) => submitted[i]);

  const handleSelect = (qIndex: number, oIndex: number) => {
    if (submitted[qIndex]) return;
    setSelected(prev => ({ ...prev, [qIndex]: oIndex }));
  };

  const handleSubmit = (qIndex: number) => {
    if (selected[qIndex] === undefined) return;
    setSubmitted(prev => ({ ...prev, [qIndex]: true }));
    onAnswer(qIndex, selected[qIndex]);

    // Check if all are now answered
    const nextSubmitted = { ...submitted, [qIndex]: true };
    if (questions.every((_, i) => nextSubmitted[i])) {
      onAllAnswered();
    }
  };

  return (
    <div className="space-y-8">
      {label && (
        <div className="text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary-dark font-medium text-sm">
            {label}
          </span>
          {!isGraded && (
            <p className="text-sm text-text-muted mt-2">Not graded — just to get you thinking.</p>
          )}
        </div>
      )}

      {questions.map((q, qIndex) => {
        const isSubmitted = submitted[qIndex];
        const selectedOption = selected[qIndex];
        const isCorrect = selectedOption !== undefined && q.options[selectedOption]?.isCorrect;

        return (
          <div key={qIndex} className="p-6 rounded-xl border border-border bg-white">
            <p className="font-medium text-lg mb-4">
              <span className="text-text-muted mr-2">Q{qIndex + 1}.</span>
              {q.question}
            </p>

            <div className="space-y-2 mb-4">
              {q.options.map((opt, oIndex) => {
                const isSelected = selectedOption === oIndex;
                const isOptionCorrect = opt.isCorrect;
                let optionClass = 'border-border bg-bg hover:border-primary/50 cursor-pointer';

                if (isSubmitted) {
                  if (isOptionCorrect) {
                    optionClass = 'border-success bg-success/5';
                  } else if (isSelected && !isOptionCorrect) {
                    optionClass = 'border-danger bg-danger/5';
                  } else {
                    optionClass = 'border-border bg-bg opacity-50';
                  }
                } else if (isSelected) {
                  optionClass = 'border-primary bg-primary/5';
                }

                return (
                  <button
                    key={oIndex}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${optionClass}`}
                    onClick={() => handleSelect(qIndex, oIndex)}
                    disabled={isSubmitted}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-medium shrink-0 ${
                        isSubmitted && isOptionCorrect ? 'border-success text-success bg-success/10' :
                          isSubmitted && isSelected && !isOptionCorrect ? 'border-danger text-danger bg-danger/10' :
                          isSelected ? 'border-primary text-primary bg-primary/10' : 'border-text-muted text-text-muted'
                      }`}>
                        {String.fromCharCode(65 + oIndex)}
                      </span>
                      <span className="flex-1">{opt.text}</span>
                      {isSubmitted && isOptionCorrect && <CheckCircle className="w-5 h-5 text-success shrink-0" />}
                      {isSubmitted && isSelected && !isOptionCorrect && <XCircle className="w-5 h-5 text-danger shrink-0" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {!isSubmitted && (
              <button
                onClick={() => handleSubmit(qIndex)}
                disabled={selectedOption === undefined}
                className="px-6 py-2.5 rounded-lg bg-primary text-white font-medium text-sm hover:bg-primary-dark disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Check Answer
              </button>
            )}

            {isSubmitted && (
              <div className={`p-4 rounded-lg mt-2 ${isCorrect ? 'bg-success/10 border border-success/20' : 'bg-danger/10 border border-danger/20'}`}>
                <div className="flex items-start gap-2">
                  {isCorrect ? <CheckCircle className="w-5 h-5 text-success shrink-0 mt-0.5" /> : <XCircle className="w-5 h-5 text-danger shrink-0 mt-0.5" />}
                  <p className="text-sm leading-relaxed">
                    {isCorrect ? q.correctFeedback : q.wrongFeedback}
                  </p>
                </div>
              </div>
            )}
          </div>
        );
      })}

      {allAnswered && (
        <div className="text-center p-4 rounded-xl bg-success/10 border border-success/20">
          <p className="font-medium text-success">
            {isGraded ? 'All questions answered! You may continue.' : 'Great start! Let\'s dive in.'}
          </p>
        </div>
      )}
    </div>
  );
}
