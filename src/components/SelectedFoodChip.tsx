import type { Food } from "../types";

type SelectedFoodChipProps = {
  food: Food;
  onRemove: () => void;
};

export default function SelectedFoodChip({ food, onRemove }: SelectedFoodChipProps) {
  return (
    <button className="selected-food-chip" type="button" onClick={onRemove}>
      <span>{food.icon}</span>
      <b>{food.name}</b>
      <small>{food.protein}g</small>
    </button>
  );
}
