"use client";

import { useState, useCallback } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { QUESTION_BANK } from "@/lib/exam/questions";
import { ExamQuestion } from "@/components/exam/ExamQuestion";
import type { AnswerMap, TestResult } from "@/types/exam";

const TEST_COUNT = 5; // questions drawn from bank for a test

function drawQuestions(): typeof QUESTION_BANK {
  const shuffled = [...QUESTION_BANK].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(TEST_COUNT, shuffled.length));
}

export default function TestPage() {
  const t = useTranslations("course");
  const [questions, setQuestions] = useState(drawQuestions);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<TestResult | null>(null);

  const question = questions[currentIndex];
  const selectedAnswer = answers[question.id];

  const handleSelect = useCallback(
    (idx: number) => {
      setAnswers((prev) => ({ ...prev, [question.id]: idx }));
    },
    [question.id],
  );

  const handleSubmitTest = () => {
    // Calculate score
    const details = questions.map((q) => {
      const userAnswer = answers[q.id];
      return {
        questionId: q.id,
        userAnswer: userAnswer ?? -1,
        correctAnswer: q.correctIndex,
        isCorrect: userAnswer === q.correctIndex,
      };
    });

    const correctCount = details.filter((d) => d.isCorrect).length;
    const score = Math.round((correctCount / questions.length) * 100);
    const passed = score >= 80;

    // TODO: Upload result to database here
    // await db.insert(testResults).values({ userId, score, passed, ... });

    setResult({ totalQuestions: questions.length, correctCount, score, passed, details });
    setSubmitted(true);
  };

  // ── Results screen ──────────────────────────────────────────
  if (submitted && result) {
    return (
      <div className="flex flex-col min-h-screen bg-white px-4 py-12 items-center">
        <div className="w-full max-w-md text-center">
          <div
            className={`text-6xl font-bold mb-4 ${
              result.passed ? "text-green-600" : "text-red-600"
            }`}
          >
            {result.score}%
          </div>
          <h2 className="text-xl font-semibold mb-2">
            {result.passed ? "🎉 Passed!" : "Try again"}
          </h2>
          <p className="text-zinc-500 text-sm mb-8">
            {result.correctCount} / {result.totalQuestions} correct
          </p>

          {/* Review answers */}
          <div className="text-left space-y-3 mb-8">
            {questions.map((q, i) => {
              const detail = result.details[i];
              return (
                <div
                  key={q.id}
                  className={`rounded-xl border p-4 ${
                    detail.isCorrect
                      ? "border-green-200 bg-green-50"
                      : "border-red-200 bg-red-50"
                  }`}
                >
                  <p className="text-sm font-medium mb-1">
                    {i + 1}. {q.question}
                  </p>
                  <p className="text-xs text-zinc-600">
                    Your answer: {q.options[detail.userAnswer] ?? "(skipped)"}
                  </p>
                  {!detail.isCorrect && (
                    <p className="text-xs text-green-700 font-medium">
                      Correct: {q.options[detail.correctAnswer]}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => {
                setQuestions(drawQuestions());
                setCurrentIndex(0);
                setAnswers({});
                setSubmitted(false);
                setResult(null);
              }}
              className="flex-1 rounded-full bg-zinc-900 text-white py-3 font-medium"
            >
              Retake Test
            </button>
            <Link
              href="/course"
              className="flex-1 rounded-full border border-zinc-300 py-3 text-center font-medium"
            >
              Back to Course
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ── Question screen ──────────────────────────────────────────
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <header className="flex items-center justify-between px-4 py-3">
        <Link href="/course" className="text-sm text-zinc-600 hover:text-zinc-900">
          ← {t("backToCourse")}
        </Link>
        <span className="text-xs text-zinc-500">
          {Object.keys(answers).length} / {questions.length} answered
        </span>
      </header>

      <main className="flex-1 px-4 py-6 max-w-lg mx-auto w-full">
        <ExamQuestion
          question={question}
          questionNumber={currentIndex + 1}
          totalQuestions={questions.length}
          selectedAnswer={selectedAnswer}
          onSelect={handleSelect}
          showImmediateFeedback={false} // no feedback during test
          showHint={false}
        />

        {/* Navigation */}
        <div className="mt-6 flex gap-2">
          <button
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            disabled={currentIndex === 0}
            className="flex-1 rounded-full border border-zinc-300 py-3 text-sm disabled:opacity-40"
          >
            ← Previous
          </button>
          {currentIndex < questions.length - 1 ? (
            <button
              onClick={() =>
                setCurrentIndex((i) => Math.min(i + 1, questions.length - 1))
              }
              className="flex-1 rounded-full bg-zinc-900 text-white py-3 text-sm"
            >
              Next →
            </button>
          ) : (
            <button
              onClick={handleSubmitTest}
              disabled={Object.keys(answers).length === 0}
              className="flex-1 rounded-full bg-green-600 text-white py-3 text-sm font-medium disabled:opacity-40"
            >
              Submit Test
            </button>
          )}
        </div>

        {/* Question navigator */}
        <div className="mt-6">
          <p className="text-xs text-zinc-500 mb-2 text-center">
            Tap a number to jump back and modify your answer
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {questions.map((q, i) => (
              <button
                key={q.id}
                onClick={() => setCurrentIndex(i)}
                className={`h-9 w-9 rounded-full text-sm font-medium ${
                  i === currentIndex
                    ? "bg-zinc-900 text-white"
                    : answers[q.id] !== undefined
                      ? "bg-green-100 text-green-800"
                      : "bg-zinc-100 text-zinc-600"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
