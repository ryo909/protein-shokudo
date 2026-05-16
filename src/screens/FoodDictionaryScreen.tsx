import AppShell from "../components/AppShell";
import FoodDictionaryCard from "../components/FoodDictionaryCard";
import { DICTIONARY_COPY, EMPTY_STATES } from "../data/copy";
import type { Food } from "../types";

type FoodDictionaryScreenProps = {
  foods: Food[];
  onBack: () => void;
};

export default function FoodDictionaryScreen({ foods, onBack }: FoodDictionaryScreenProps) {
  return (
    <AppShell title={DICTIONARY_COPY.screenTitle} onBack={onBack}>
      <p className="lead-text">{DICTIONARY_COPY.description}</p>
      <div className="dictionary-list">
        {foods.length === 0
          ? EMPTY_STATES.dictionary
          : foods.map((food) => <FoodDictionaryCard key={food.id} food={food} />)}
      </div>
    </AppShell>
  );
}
