import AppShell from "../components/AppShell";
import LearningMemo from "../components/LearningMemo";
import NoticeBox from "../components/NoticeBox";
import PrimaryButton from "../components/PrimaryButton";
import ResultStamp from "../components/ResultStamp";
import SecondaryButton from "../components/SecondaryButton";
import { EMPTY_STATES, GRADE_INFO, RESULT_COPY } from "../data/copy";
import { formatProtein, getRandomResultComment } from "../lib/game";
import type { Customer, Food, Grade } from "../types";

type ResultScreenProps = {
  customer: Customer;
  selectedFoods: Food[];
  target: number;
  total: number;
  diff: number;
  grade: Grade;
  bannedFoods: Food[];
  hasViolation: boolean;
  onNext: () => void;
  onRetry: () => void;
  onDictionary: () => void;
  onHome: () => void;
};

export default function ResultScreen({
  customer,
  selectedFoods,
  target,
  total,
  diff,
  grade,
  bannedFoods,
  hasViolation,
  onNext,
  onRetry,
  onDictionary,
  onHome
}: ResultScreenProps) {
  const info = GRADE_INFO[grade];
  const diffLabel = diff === 0 ? "0g" : `${diff > 0 ? "+" : ""}${diff}g`;

  return (
    <AppShell title={RESULT_COPY.screenTitle}>
      <section className="stamp-area">
        <ResultStamp grade={grade} />
        <h2>{info.label}</h2>
      </section>

      <section className="score-table">
        <div>
          <span>{RESULT_COPY.targetProtein}</span>
          <strong>{formatProtein(target)}</strong>
        </div>
        <div>
          <span>{RESULT_COPY.servedProtein}</span>
          <strong>{formatProtein(total)}</strong>
        </div>
        <div>
          <span>{RESULT_COPY.diff}</span>
          <strong>{diffLabel}</strong>
        </div>
      </section>

      {hasViolation ? (
        <NoticeBox tone="warning" title={RESULT_COPY.violationTitle}>
          <p>{RESULT_COPY.violationComment}</p>
          <p>対象: {Array.from(new Set(bannedFoods.map((food) => food.name))).join("、")}</p>
        </NoticeBox>
      ) : null}

      <section className="comment-card">
        <h2>{RESULT_COPY.customerComment}</h2>
        <p>「{getRandomResultComment(grade)}」</p>
      </section>

      <LearningMemo lesson={customer.lesson} hint={customer.successHint} />

      <section className="selected-meal">
        <h2>{RESULT_COPY.selectedMeal}</h2>
        {selectedFoods.length === 0 ? (
          <p>{EMPTY_STATES.selectedMeal}</p>
        ) : (
          <div className="meal-list">
            {selectedFoods.map((food, index) => (
              <span key={`${food.id}-${index}`}>
                {food.icon} {food.name} {food.protein}g
              </span>
            ))}
          </div>
        )}
      </section>

      <div className="result-actions">
        <PrimaryButton onClick={onNext}>{RESULT_COPY.nextCustomerCta}</PrimaryButton>
        <SecondaryButton onClick={onRetry}>{RESULT_COPY.retryCta}</SecondaryButton>
        <button className="text-button" type="button" onClick={onDictionary}>
          {RESULT_COPY.dictionaryCta}
        </button>
        <button className="text-button" type="button" onClick={onHome}>
          {RESULT_COPY.backHomeCta}
        </button>
      </div>
    </AppShell>
  );
}
