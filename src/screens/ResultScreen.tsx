import AppShell from "../components/AppShell";
import LearningMemo from "../components/LearningMemo";
import NoticeBox from "../components/NoticeBox";
import PrimaryButton from "../components/PrimaryButton";
import ResultStamp from "../components/ResultStamp";
import SecondaryButton from "../components/SecondaryButton";
import { EMPTY_STATES, GRADE_INFO, RESULT_COPY } from "../data/copy";
import { formatProtein, getRandomResultComment } from "../lib/game";
import type { Customer, Food, Grade, ResultBreakdown } from "../types";

type ResultScreenProps = {
  customer: Customer;
  selectedFoods: Food[];
  target: number;
  total: number;
  diff: number;
  grade: Grade;
  breakdown: ResultBreakdown;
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
  breakdown,
  bannedFoods,
  hasViolation,
  onNext,
  onRetry,
  onDictionary,
  onHome
}: ResultScreenProps) {
  const info = GRADE_INFO[grade];
  const diffLabel = diff === 0 ? "0g" : `${diff > 0 ? "+" : ""}${diff}g`;
  const extraComment = hasViolation
    ? "タンパク質量だけでなく、注文条件も評価に入っています。"
    : breakdown.proteinScore >= 55 && breakdown.ruleScore < 24
      ? "量はかなり良いですが、注文らしさでまだ伸ばせます。"
      : breakdown.ruleScore >= 24 && breakdown.proteinScore < 45
        ? "注文条件は良い流れです。次は目標gとの差を詰めましょう。"
        : "量、条件、定食バランスを合わせて総合評価しています。";

  return (
    <AppShell title={RESULT_COPY.screenTitle}>
      <div className="result-top">
        <section className="stamp-area">
          <ResultStamp grade={grade} />
          <h2>{info.label}</h2>
        </section>

        <div>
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

          <section className="breakdown-card">
            <h2>評価内訳</h2>
            <div className="breakdown-row">
              <span>タンパク質一致度</span>
              <strong>{breakdown.proteinScore} / 60</strong>
            </div>
            <div className="breakdown-row">
              <span>注文適合</span>
              <strong>{breakdown.ruleScore} / 30</strong>
            </div>
            <div className="breakdown-row">
              <span>定食バランス</span>
              <strong>{breakdown.balanceScore} / 10</strong>
            </div>
            <div className="breakdown-row total">
              <span>合計</span>
              <strong>{breakdown.totalScore} / 100</strong>
            </div>
          </section>
        </div>
      </div>

      {hasViolation ? (
        <NoticeBox tone="warning" title={RESULT_COPY.violationTitle}>
          <p>{RESULT_COPY.violationComment}</p>
          <p>対象: {Array.from(new Set(bannedFoods.map((food) => food.name))).join("、")}</p>
        </NoticeBox>
      ) : null}

      <section className="comment-card">
        <h2>{RESULT_COPY.customerComment}</h2>
        <p>「{getRandomResultComment(grade)}」</p>
        <p className="comment-note">{extraComment}</p>
      </section>

      <section className="result-checks">
        <div>
          <h2>達成できたこと</h2>
          {breakdown.matchedChecks.length === 0 ? (
            <p>まだありません。</p>
          ) : (
            <ul>
              {breakdown.matchedChecks.map((check) => (
                <li key={check}>{check}</li>
              ))}
            </ul>
          )}
        </div>
        <div>
          <h2>改善したいこと</h2>
          {breakdown.failedChecks.length === 0 ? (
            <p>大きな改善点はありません。</p>
          ) : (
            <ul>
              {breakdown.failedChecks.map((check) => (
                <li key={check}>{check}</li>
              ))}
            </ul>
          )}
        </div>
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
