import type { Food } from "../types";
import type { Customer } from "../types";
import { getFoodSelectionBlockReason } from "../lib/game";
import FoodCard from "./FoodCard";

type FoodGridProps = {
  customer: Customer;
  foods: Food[];
  selectedFoods: Food[];
  onAddFood: (foodId: string) => void;
};

export default function FoodGrid({ customer, foods, selectedFoods, onAddFood }: FoodGridProps) {
  return (
    <div className="food-grid">
      {foods.map((food) => {
        const selectedCount = selectedFoods.filter((selectedFood) => selectedFood.id === food.id).length;
        const disabledReason = getFoodSelectionBlockReason(customer, selectedFoods, food);
        return (
          <FoodCard
            key={food.id}
            food={food}
            selectedCount={selectedCount}
            disabledReason={disabledReason}
            onAdd={() => onAddFood(food.id)}
          />
        );
      })}
    </div>
  );
}
