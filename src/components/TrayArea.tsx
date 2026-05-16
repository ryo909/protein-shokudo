import { EMPTY_STATES, KITCHEN_COPY } from "../data/copy";
import type { Food } from "../types";
import SelectedFoodChip from "./SelectedFoodChip";

type TrayAreaProps = {
  selectedFoods: Food[];
  onRemoveFood: (index: number) => void;
};

export default function TrayArea({ selectedFoods, onRemoveFood }: TrayAreaProps) {
  return (
    <section>
      <div className="section-label tray-label">{KITCHEN_COPY.trayTitle}</div>
      <div className="tray-area">
        {selectedFoods.length === 0 ? (
          <p className="empty-tray">{EMPTY_STATES.tray}</p>
        ) : (
          selectedFoods.map((food, index) => (
            <SelectedFoodChip
              key={`${food.id}-${index}`}
              food={food}
              onRemove={() => onRemoveFood(index)}
            />
          ))
        )}
      </div>
      <p className="hint-text">{KITCHEN_COPY.removeHint}</p>
    </section>
  );
}
