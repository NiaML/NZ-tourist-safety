"use client";

import { useState } from "react";
import type { Question } from "@/types/exam";

type Props = {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: number | undefined;
  onSelect: (index: number) => void;
  // Mode-specific features
  showImmediateFeedback?: boolean; // practice mode
  showHint?: boolean; // practice mode
  onShowHint?: () => void;
};

export function ExamQuestion({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onSelect,
  showImmediateFeedback = false,
  showHint = false,
  onShowHint,
}: Props) {
  const [hintVisible, setHintVisible] = useState(false);

  const isCorrect =
    showImmediateFeedback && selectedAnswer === question.correctIndex;
  const isWrong =
    showImmediateFeedback &&
    selectedAnswer !== undefined &&
    selectedAnswer !== question.correctIndex;

  return (
    <div className="flex flex-col gap-4">
      {/* Progress */}
      <div className="flex items-center justify-between text-xs text-zinc-500">
        <span>
          Question {questionNumber} / {totalQuestions}
        </span>
        <span className="capitalize">{question.category.replace("-", " ")}</span>
      </div>

      {/* Question text */}
      <h2 className="text-lg font-semibold text-zinc-900 leading-snug">
        {question.question}
      </h2>

      {/* Options */}
      <div className="flex flex-col gap-2">
        {question.options.map((option, idx) => {
          const isSelected = selectedAnswer === idx;
          let style = "border-zinc-200 bg-white hover:border-zinc-400";

          if (showImmediateFeedback) {
            if (idx === question.correctIndex) {
              style = "border-green-500 bg-green-50";
            } else if (isSelected && idx !== question.correctIndex) {
              style = "border-red-400 bg-red-50";
            } else if (isSelected) {
              style = "border-zinc-400 bg-zinc-50";
            }
          } else if (isSelected) {
            style = "border-zinc-900 bg-zinc-50";
          }

          return (
            <button
              key={idx}
              onClick={() => onSelect(idx)}
              className={`flex items-center gap-3 rounded-xl border-2 px-4 py-3 text-left text-sm transition-all active:scale-[0.98] ${style}`}
            >
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                  isSelected
                    ? "bg-zinc-900 text-white"
                    : "bg-zinc-100 text-zinc-600"
                }`}
              >
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="flex-1">{option}</span>
              {showImmediateFeedback && idx === question.correctIndex && (
                <span className="text-green-600 font-bold">✓</span>
              )}
              {isWrong && isSelected && (
                <span className="text-red-500 font-bold">✗</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Hint (practice only) */}
      {showHint && (
        <div>
          {!hintVisible ? (
            <button
              onClick={() => {
                setHintVisible(true);
                onShowHint?.();
              }}
              className="text-xs text-zinc-500 underline"
            >
              💡 Show hint
            </button>
          ) : (
            <p className="text-xs text-amber-700 bg-amber-50 rounded-lg px-3 py-2">
              {question.hint}
            </p>
          )}
        </div>
      )}

      {/* Explanation (practice mode, after answering) */}
      {showImmediateFeedback && selectedAnswer !== undefined && (
        <div className="text-xs text-zinc-600 bg-zinc-50 rounded-lg px-3 py-2">
          <strong>Explanation:</strong> {question.explanation}
        </div>
      )}
    </div>
  );
}
