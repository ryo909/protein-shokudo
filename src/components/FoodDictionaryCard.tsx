import { DICTIONARY_COPY } from "../data/copy";
import type { Food } from "../types";

type FoodDictionaryCardProps = {
  food: Food;
};

export default function FoodDictionaryCard({ food }: FoodDictionaryCardProps) {
  const categoryLabels = {
    main: "主菜",
    side: "副菜",
    drink: "飲み物",
    support: "補助"
  };
  const weightLabels = {
    light: "軽め",
    normal: "ふつう",
    heavy: "重め"
  };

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
      <div className="food-meta-row">
        <span>{categoryLabels[food.category]}</span>
        <span>最大{food.maxQuantity}個</span>
        <span>{weightLabels[food.weightLevel]}</span>
      </div>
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
