import { DICTIONARY_COPY } from "../data/copy";
import type { Food } from "../types";

type FoodDictionaryCardProps = {
  food: Food;
};

export default function FoodDictionaryCard({ food }: FoodDictionaryCardProps) {
  return (
    <article className="dictionary-card">
      <div className="dictionary-card-top">
        <span>{food.icon}</span>
        <div>
          <h2>{food.name}</h2>
          <p>{food.shortDescription}</p>
        </div>
        <strong>{food.protein}g</strong>
      </div>
      <p>{food.description}</p>
      <div className="mini-label">{DICTIONARY_COPY.tagLabel}</div>
      <div className="tag-row">
        {food.tagLabels.map((tag) => (
          <span className="tag-chip tag-paper" key={tag}>
            {tag}
          </span>
        ))}
      </div>
      <div className="mini-label">{DICTIONARY_COPY.hintLabel}</div>
      <p className="dictionary-hint">{food.hint}</p>
    </article>
  );
}
