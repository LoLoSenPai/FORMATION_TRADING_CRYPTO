"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Circle, RotateCcw, XCircle } from "lucide-react";

import { getModuleProgress, saveQuizResult } from "@/lib/progress";
import type { QuizQuestion } from "@/types/modules";

type LessonQuizProps = {
  moduleSlug: string;
  questions: QuizQuestion[];
};

type AnswerState = Record<string, number>;

export function LessonQuiz({ moduleSlug, questions }: LessonQuizProps) {
  const [answers, setAnswers] = useState<AnswerState>({});
  const [submitted, setSubmitted] = useState(false);
  const [savedScore, setSavedScore] = useState<number | null>(null);

  useEffect(() => {
    const progress = getModuleProgress(moduleSlug);
    if (progress?.completed && typeof progress.quizScore === "number") {
      setSavedScore(progress.quizScore);
    }
  }, [moduleSlug]);

  const score = useMemo(() => {
    return questions.reduce((total, question) => {
      return total + (answers[question.id] === question.correctAnswer ? 1 : 0);
    }, 0);
  }, [answers, questions]);

  const allAnswered = questions.every((question) => question.id in answers);

  function submitQuiz() {
    if (!allAnswered) {
      return;
    }

    saveQuizResult(moduleSlug, score, questions.length);
    setSavedScore(score);
    setSubmitted(true);
  }

  function resetQuiz() {
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.045] p-6 shadow-panel">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium text-signal-cyan">Mini quiz</p>
          <h2 className="mt-1 text-2xl font-semibold text-white">
            Vérifie ta lecture du contexte
          </h2>
        </div>
        {savedScore !== null ? (
          <p className="rounded-md border border-signal-green/25 bg-signal-green/10 px-3 py-2 text-sm font-medium text-signal-green">
            Dernier score : {savedScore}/{questions.length}
          </p>
        ) : null}
      </div>

      <div className="mt-6 grid gap-5">
        {questions.map((question, index) => {
          const selectedAnswer = answers[question.id];
          const isCorrect = selectedAnswer === question.correctAnswer;

          return (
            <article
              className="rounded-lg border border-white/10 bg-black/20 p-5"
              key={question.id}
            >
              <h3 className="text-base font-semibold text-white">
                {index + 1}. {question.question}
              </h3>
              <div className="mt-4 grid gap-3">
                {question.options.map((option, optionIndex) => {
                  const selected = selectedAnswer === optionIndex;
                  const showCorrect =
                    submitted && optionIndex === question.correctAnswer;
                  const showIncorrect =
                    submitted && selected && optionIndex !== question.correctAnswer;

                  return (
                    <button
                      className={`flex items-start gap-3 rounded-md border px-4 py-3 text-left text-sm leading-6 transition ${
                        selected
                          ? "border-signal-cyan/55 bg-signal-cyan/10 text-white"
                          : "border-white/10 bg-white/[0.03] text-white/70 hover:border-white/25 hover:text-white"
                      } ${
                        showCorrect
                          ? "border-signal-green/70 bg-signal-green/10 text-white"
                          : ""
                      } ${
                        showIncorrect
                          ? "border-signal-red/70 bg-signal-red/10 text-white"
                          : ""
                      }`}
                      disabled={submitted}
                      key={option}
                      onClick={() =>
                        setAnswers((current) => ({
                          ...current,
                          [question.id]: optionIndex
                        }))
                      }
                      type="button"
                    >
                      <span className="mt-0.5 text-white/70">
                        {showCorrect ? (
                          <CheckCircle2 size={18} />
                        ) : showIncorrect ? (
                          <XCircle size={18} />
                        ) : (
                          <Circle size={18} />
                        )}
                      </span>
                      {option}
                    </button>
                  );
                })}
              </div>

              {submitted ? (
                <p
                  className={`mt-4 rounded-md border px-4 py-3 text-sm leading-6 ${
                    isCorrect
                      ? "border-signal-green/20 bg-signal-green/10 text-white/76"
                      : "border-signal-amber/25 bg-signal-amber/10 text-white/76"
                  }`}
                >
                  {question.explanation}
                </p>
              ) : null}
            </article>
          );
        })}
      </div>

      {submitted ? (
        <div
          className={`mt-6 rounded-lg border p-4 ${
            score === questions.length
              ? "border-signal-green/25 bg-signal-green/10"
              : "border-signal-amber/25 bg-signal-amber/10"
          }`}
        >
          <p className="text-sm font-semibold text-white">
            {score === questions.length ? "Module validé" : "Correction enregistrée"} :
            {" "}
            {score}/{questions.length}
          </p>
          <p className="mt-2 text-sm leading-6 text-white/64">
            Les réponses restent locales. L'objectif est de repérer les points à
            revoir, pas de créer un score de performance.
          </p>
        </div>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          className="inline-flex items-center justify-center rounded-md bg-signal-green px-5 py-3 text-sm font-semibold text-black transition hover:bg-white disabled:cursor-not-allowed disabled:bg-white/[0.12] disabled:text-white/35"
          disabled={!allAnswered || submitted}
          onClick={submitQuiz}
          type="button"
        >
          Valider le quiz
        </button>
        <button
          className="inline-flex items-center justify-center gap-2 rounded-md border border-white/12 px-5 py-3 text-sm font-semibold text-white/78 transition hover:border-white/28 hover:text-white"
          onClick={resetQuiz}
          type="button"
        >
          <RotateCcw size={16} />
          Recommencer
        </button>
      </div>
    </section>
  );
}
