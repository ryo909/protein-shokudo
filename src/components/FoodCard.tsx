import type { Food } from "../types";

type FoodCardProps = {
  food: Food;
  selectedCount: number;
  disabledReason: string | null;
  onAdd: () => void;
};

export default function FoodCard({ food, selectedCount, disabledReason, onAdd }: FoodCardProps) {
  const remaining = Math.max(food.maxQuantity - selectedCount, 0);
  const disabled = Boolean(disabledReason);

  return (
    <button className="food-card" type="button" onClick={onAdd} disabled={disabled} title={disabledReason ?? ""}>
      <span className="food-icon">{food.icon}</span>
      <strong>{food.name}</strong>
      <span className="food-protein">+{food.protein}g</span>
      <span className={`food-stock ${disabled ? "is-empty" : ""}`}>残り{remaining}</span>
      {disabledReason && remaining > 0 ? <span className="food-reason">上限</span> : null}
      <span className="food-tags">{food.tagLabels.slice(0, 2).join(" / ")}</span>
    </button>
  );
}
