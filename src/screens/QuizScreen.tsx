import AppShell from "../components/AppShell";
import NoticeBox from "../components/NoticeBox";
import PrimaryButton from "../components/PrimaryButton";
import { ACTIVITY_FACTORS, ACTIVITY_LABELS } from "../data/customers";
import { QUIZ_COPY } from "../data/copy";
import { formatProtein } from "../lib/game";
import type { Customer } from "../types";

type QuizScreenProps = {
  customer: Customer;
  dailyTarget: number;
  choices: number[];
  selectedAnswer: number | null;
  answered: boolean;
  onBack: () => void;
  onSelect: (answer: number) => void;
  onNext: () => void;
};

export default function QuizScreen({
  customer,
  dailyTarget,
  choices,
  selectedAnswer,
  answered,
  onBack,
  onSelect,
  onNext
}: QuizScreenProps) {
  const isCorrect = selectedAnswer === dailyTarget;

  return (
    <AppShell title={QUIZ_COPY.screenTitle} onBack={onBack}>
      <section className="memo-card blackboard">
        <span>{QUIZ_COPY.formulaLabel}</span>
        <strong>
          {customer.weightKg}kg × {ACTIVITY_LABELS[customer.activity]}係数
          {ACTIVITY_FACTORS[customer.activity]}
        </strong>
      </section>

      <section className="quiz-panel">
        <h2>{QUIZ_COPY.questionPrefix}</h2>
        <div className="choice-grid">
          {choices.map((choice) => {
            const selected = selectedAnswer === choice;
            const correct = answered && choice === dailyTarget;
            return (
              <button
                key={choice}
                className={`choice-button ${selected ? "is-selected" : ""} ${
                  correct ? "is-correct" : ""
                }`}
                type="button"
                onClick={() => onSelect(choice)}
              >
                {formatProtein(choice)}
              </button>
            );
          })}
        </div>
      </section>

      {answered ? (
        <NoticeBox title={isCorrect ? QUIZ_COPY.correct : QUIZ_COPY.incorrect}>
          <p>
            {QUIZ_COPY.explanationPrefix}: {customer.weightKg}kg ×{" "}
            {ACTIVITY_FACTORS[customer.activity]} = {formatProtein(dailyTarget)}
          </p>
          <p>
            {QUIZ_COPY.mealTargetIntro} {formatProtein(customer.mealTargetProtein)}
          </p>
        </NoticeBox>
      ) : (
        <NoticeBox title="栄養士のメモ">
          <p>{QUIZ_COPY.quizTip}</p>
        </NoticeBox>
      )}

      <PrimaryButton onClick={onNext} disabled={!answered}>
        {QUIZ_COPY.nextCta}
      </PrimaryButton>
    </AppShell>
  );
}
