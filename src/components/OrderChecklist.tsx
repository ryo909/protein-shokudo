import { getAbsProteinDiff, getRuleCheckItems, formatProtein } from "../lib/game";
import type { Customer, Food, RuleCheck } from "../types";

type OrderChecklistProps = {
  customer: Customer;
  selectedFoods: Food[];
  total: number;
};

export default function OrderChecklist({ customer, selectedFoods, total }: OrderChecklistProps) {
  const target = customer.mealTargetProtein;
  const absDiff = getAbsProteinDiff(target, total);
  const proteinCheck: RuleCheck = {
    id: "proteinTarget",
    label: `目標${formatProtein(target)}に近づける`,
    passed: absDiff <= 2,
    isViolation: selectedFoods.length > 0 && absDiff > 10
  };
  const checks = [proteinCheck, ...getRuleCheckItems(customer, selectedFoods)];

  return (
    <section className="order-checklist">
      <h2>注文チェック</h2>
      <div className="check-list">
        {checks.map((check) => (
          <div
            className={`check-item ${check.passed ? "is-passed" : ""} ${
              check.isViolation ? "is-violation" : ""
            }`}
            key={check.id}
          >
            <span>{check.passed ? "✓" : check.isViolation ? "!" : "□"}</span>
            <p>{check.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
