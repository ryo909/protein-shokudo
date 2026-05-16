import AppShell from "../components/AppShell";
import BottomActionBar from "../components/BottomActionBar";
import FoodGrid from "../components/FoodGrid";
import NoticeBox from "../components/NoticeBox";
import PrimaryButton from "../components/PrimaryButton";
import ProgressBar from "../components/ProgressBar";
import ProteinSummary from "../components/ProteinSummary";
import TagChip from "../components/TagChip";
import TrayArea from "../components/TrayArea";
import { KITCHEN_COPY } from "../data/copy";
import { formatProtein, getRemainingProtein } from "../lib/game";
import type { Customer, Food } from "../types";

type KitchenScreenProps = {
  customer: Customer;
  foods: Food[];
  selectedFoods: Food[];
  total: number;
  bannedFoods: Food[];
  hasViolation: boolean;
  onBack: () => void;
  onAddFood: (foodId: string) => void;
  onRemoveFood: (index: number) => void;
  onServe: () => void;
};

export default function KitchenScreen({
  customer,
  foods,
  selectedFoods,
  total,
  bannedFoods,
  hasViolation,
  onBack,
  onAddFood,
  onRemoveFood,
  onServe
}: KitchenScreenProps) {
  const target = customer.mealTargetProtein;
  const remaining = getRemainingProtein(target, total);
  const status =
    remaining === 0 ? KITCHEN_COPY.perfect : remaining < 0 ? KITCHEN_COPY.tooMuch : KITCHEN_COPY.almost;
  const canServe = selectedFoods.length > 0;

  return (
    <AppShell title={KITCHEN_COPY.screenTitle} onBack={onBack} className="with-bottom-bar">
      <section className="mini-customer ticket-card">
        <div className="customer-avatar small">{customer.icon}</div>
        <div>
          <h2>{customer.name}</h2>
          <p>
            {customer.mealScene} / 目標 {formatProtein(target)}
          </p>
          <div className="tag-row">
            {customer.conditionTags.map((tag) => (
              <TagChip key={tag} label={tag} />
            ))}
          </div>
        </div>
      </section>

      <ProteinSummary target={target} total={total} />
      <ProgressBar target={target} total={total} />
      <p className={`kitchen-status ${remaining === 0 ? "is-perfect" : remaining < 0 ? "is-over" : ""}`}>
        {status}
      </p>

      {hasViolation ? (
        <NoticeBox tone="warning" title="注文条件に注意">
          <p>{KITCHEN_COPY.bannedWarning}</p>
          <p>対象: {Array.from(new Set(bannedFoods.map((food) => food.name))).join("、")}</p>
        </NoticeBox>
      ) : null}

      <TrayArea selectedFoods={selectedFoods} onRemoveFood={onRemoveFood} />

      <section>
        <div className="section-label">{KITCHEN_COPY.chooseFoods}</div>
        <FoodGrid foods={foods} onAddFood={onAddFood} />
      </section>

      <BottomActionBar>
        <div className="bar-summary">
          <span>現在 {formatProtein(total)}</span>
          <b>{remaining >= 0 ? `あと ${formatProtein(remaining)}` : `${formatProtein(Math.abs(remaining))} 多め`}</b>
        </div>
        <PrimaryButton onClick={onServe} disabled={!canServe}>
          {canServe ? KITCHEN_COPY.serveCta : KITCHEN_COPY.noFoodWarning}
        </PrimaryButton>
      </BottomActionBar>
    </AppShell>
  );
}
