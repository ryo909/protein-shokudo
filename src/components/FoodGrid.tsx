import type { Food } from "../types";
import FoodCard from "./FoodCard";

type FoodGridProps = {
  foods: Food[];
  onAddFood: (foodId: string) => void;
};

export default function FoodGrid({ foods, onAddFood }: FoodGridProps) {
  return (
    <div className="food-grid">
      {foods.map((food) => (
        <FoodCard key={food.id} food={food} onAdd={() => onAddFood(food.id)} />
      ))}
    </div>
  );
}
