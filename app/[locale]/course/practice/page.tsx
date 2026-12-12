"use client";

import { useState, useCallback } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { QUESTION_BANK } from "@/lib/exam/questions";
import { ExamQuestion } from "@/components/exam/ExamQuestion";
import type { AnswerMap } from "@/types/exam";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function PracticePage() {
  const t = useTranslations("course");
  const [questions, setQuestions] = useState(() => shuffle(QUESTION_BANK));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});

  const question = questions[currentIndex];
  const selectedAnswer = answers[question.id];

  const handleSelect = useCallback(
    (idx: number) => {
      setAnswers((prev) => ({ ...prev, [question.id]: idx }));
    },
    [question.id],
  );

  const handleSubmit = () => {
    setSubmitted((prev) => ({ ...prev, [question.id]: true }));
  };

  const handleNext = () => {
    setCurrentIndex((i) => Math.min(i + 1, questions.length - 1));
  };

  const handleSkip = () => {
    setCurrentIndex((i) => Math.min(i + 1, questions.length - 1));
  };

  const handleShuffle = () => {
    setQuestions(shuffle(QUESTION_BANK));
    setCurrentIndex(0);
    setAnswers({});
    setSubmitted({});
  };

  const isLast = currentIndex === questions.length - 1;

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3">
        <Link href="/course" className="text-sm text-zinc-600 hover:text-zinc-900">
          ← {t("backToCourse")}
        </Link>
        <button
          onClick={handleShuffle}
          className="text-xs text-zinc-500 underline"
        >
          🔀 Shuffle questions
        </button>
      </header>

      {/* Question area */}
      <main className="flex-1 px-4 py-6 max-w-lg mx-auto w-full">
        <ExamQuestion
          question={question}
          questionNumber={currentIndex + 1}
          totalQuestions={questions.length}
          selectedAnswer={selectedAnswer}
          onSelect={handleSelect}
          showImmediateFeedback={!!submitted[question.id]}
          showHint={!submitted[question.id]}
        />

        {/* Action buttons */}
        <div className="mt-6 flex flex-col gap-2">
          {!submitted[question.id] ? (
            <button
              onClick={handleSubmit}
              disabled={selectedAnswer === undefined}
              className="w-full rounded-full bg-zinc-900 text-white py-3 font-medium disabled:opacity-40"
            >
              Submit Answer
            </button>
          ) : (
            <button
              onClick={isLast ? handleSkip : handleNext}
              className="w-full rounded-full bg-zinc-900 text-white py-3 font-medium"
            >
              {isLast ? "Done" : "Next Question →"}
            </button>
          )}
          <button
            onClick={handleSkip}
            className="w-full rounded-full border border-zinc-300 py-3 text-sm text-zinc-600"
          >
            Skip this question
          </button>
        </div>

        {/* Progress dots */}
        <div className="mt-6 flex flex-wrap gap-1.5 justify-center">
          {questions.map((q, i) => (
            <button
              key={q.id}
              onClick={() => setCurrentIndex(i)}
              className={`h-2 w-2 rounded-full ${
                i === currentIndex
                  ? "bg-zinc-900"
                  : answers[q.id] !== undefined
                    ? "bg-green-400"
                    : "bg-zinc-200"
              }`}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
