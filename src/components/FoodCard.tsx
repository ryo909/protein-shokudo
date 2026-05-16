import type { Food } from "../types";

type FoodCardProps = {
  food: Food;
  onAdd: () => void;
};

export default function FoodCard({ food, onAdd }: FoodCardProps) {
  return (
    <button className="food-card" type="button" onClick={onAdd}>
      <span className="food-icon">{food.icon}</span>
      <strong>{food.name}</strong>
      <span className="food-protein">+{food.protein}g</span>
      <span className="food-tags">{food.tagLabels.slice(0, 2).join(" / ")}</span>
    </button>
  );
}
