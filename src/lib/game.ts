import type { Customer, Food, FoodCategory, FoodTag, Grade, ResultBreakdown, RuleCheck } from "../types";
import { ACTIVITY_FACTORS } from "../data/customers";
import { GRADE_INFO, RESULT_COMMENTS } from "../data/copy";
import { FOOD_TAG_LABELS } from "../data/foods";

export function getDailyProteinTarget(customer: Customer): number {
  const factor = ACTIVITY_FACTORS[customer.activity];
  return Math.round(customer.weightKg * factor);
}

export function getSelectedProteinTotal(selectedFoods: Food[]): number {
  return selectedFoods.reduce((sum, food) => sum + food.protein, 0);
}

export function getProteinDiff(target: number, total: number): number {
  return total - target;
}

export function getAbsProteinDiff(target: number, total: number): number {
  return Math.abs(getProteinDiff(target, total));
}

function getTagLabel(tag: FoodTag): string {
  return FOOD_TAG_LABELS[tag] ?? tag;
}

function getCategoryLabel(category: FoodCategory): string {
  const labels: Record<FoodCategory, string> = {
    main: "主菜",
    side: "副菜",
    drink: "飲み物",
    support: "補助"
  };
  return labels[category];
}

function countFoodsWithAnyTag(foods: Food[], tags: FoodTag[]): number {
  return foods.filter((food) => food.tags.some((tag) => tags.includes(tag))).length;
}

function countMainFoods(foods: Food[]): number {
  return foods.filter((food) => food.category === "main").length;
}

function countSupplementFoods(foods: Food[]): number {
  return foods.filter((food) => food.isSupplement || food.category === "support").length;
}

export function getRuleCheckItems(customer: Customer, selectedFoods: Food[]): RuleCheck[] {
  const rules = customer.rules;
  const checks: RuleCheck[] = [];

  if (rules.bannedTags?.length) {
    const hasBanned = selectedFoods.some((food) =>
      food.tags.some((tag) => rules.bannedTags?.includes(tag))
    );
    checks.push({
      id: "bannedTags",
      label: `${rules.bannedTags.map(getTagLabel).join("・")}なし`,
      passed: !hasBanned,
      isViolation: hasBanned
    });
  }

  if (rules.requiredTags?.length) {
    const requiredCount = rules.minRequiredTagMatches ?? 1;
    const matchedCount = countFoodsWithAnyTag(selectedFoods, rules.requiredTags);
    checks.push({
      id: "requiredTags",
      label: `${rules.requiredTags.map(getTagLabel).join("・")}を${requiredCount}品以上`,
      passed: matchedCount >= requiredCount
    });
  }

  if (rules.preferredTags?.length) {
    const matchedCount = countFoodsWithAnyTag(selectedFoods, rules.preferredTags);
    checks.push({
      id: "preferredTags",
      label: `${rules.preferredTags.map(getTagLabel).join("・")}を意識`,
      passed: matchedCount > 0
    });
  }

  if (typeof rules.maxItems === "number") {
    checks.push({
      id: "maxItems",
      label: `最大${rules.maxItems}品まで`,
      passed: selectedFoods.length <= rules.maxItems,
      isViolation: selectedFoods.length > rules.maxItems
    });
  }

  if (typeof rules.maxMainCount === "number") {
    const mainCount = countMainFoods(selectedFoods);
    checks.push({
      id: "maxMainCount",
      label: `主菜は${rules.maxMainCount}品まで`,
      passed: mainCount <= rules.maxMainCount,
      isViolation: mainCount > rules.maxMainCount
    });
  }

  if (typeof rules.maxSupplementCount === "number") {
    const supplementCount = countSupplementFoods(selectedFoods);
    checks.push({
      id: "maxSupplementCount",
      label: `補助食品は${rules.maxSupplementCount}回まで`,
      passed: supplementCount <= rules.maxSupplementCount,
      isViolation: supplementCount > rules.maxSupplementCount
    });
  }

  if (rules.requiredCategories?.length) {
    const missingCategories = rules.requiredCategories.filter(
      (category) => !selectedFoods.some((food) => food.category === category)
    );
    checks.push({
      id: "requiredCategories",
      label: `${rules.requiredCategories.map(getCategoryLabel).join("・")}を入れる`,
      passed: missingCategories.length === 0
    });
  }

  if (rules.avoidHeavy) {
    const hasHeavy = selectedFoods.some((food) => food.weightLevel === "heavy");
    checks.push({
      id: "avoidHeavy",
      label: "重すぎない",
      passed: !hasHeavy,
      isViolation: hasHeavy
    });
  }

  return checks;
}

export function getOrderRuleLabels(customer: Customer): string[] {
  return getRuleCheckItems(customer, []).map((check) => check.label);
}

export function getGradeByDiff(absDiff: number): Grade {
  if (absDiff === 0) return "S";
  if (absDiff <= 2) return "A";
  if (absDiff <= 5) return "B";
  if (absDiff <= 10) return "C";
  return "D";
}

export function downgradeGrade(grade: Grade, steps = 1): Grade {
  const order: Grade[] = ["S", "A", "B", "C", "D"];
  const currentIndex = order.indexOf(grade);
  const nextIndex = Math.min(currentIndex + steps, order.length - 1);
  return order[nextIndex];
}

export function hasBannedFood(customer: Customer, selectedFoods: Food[]): boolean {
  const bannedTags = customer.rules.bannedTags ?? customer.bannedFoodTags;
  if (!bannedTags || bannedTags.length === 0) {
    return false;
  }

  return selectedFoods.some((food) =>
    food.tags.some((tag) => bannedTags.includes(tag))
  );
}

export function getBannedFoods(customer: Customer, selectedFoods: Food[]): Food[] {
  const bannedTags = customer.rules.bannedTags ?? customer.bannedFoodTags;
  if (!bannedTags || bannedTags.length === 0) {
    return [];
  }

  return selectedFoods.filter((food) =>
    food.tags.some((tag) => bannedTags.includes(tag))
  );
}

export function getProteinScore(target: number, total: number): number {
  const absDiff = getAbsProteinDiff(target, total);
  if (absDiff === 0) return 60;
  return Math.max(0, 60 - absDiff * 5);
}

export function getRuleScore(customer: Customer, selectedFoods: Food[]): number {
  const checks = getRuleCheckItems(customer, selectedFoods);
  if (checks.length === 0) return 30;

  const weightedChecks = checks.map((check) => {
    if (check.id === "bannedTags") return { ...check, weight: 8 };
    if (check.id === "requiredTags") return { ...check, weight: 7 };
    if (check.id === "preferredTags") return { ...check, weight: 4 };
    if (check.id === "maxItems") return { ...check, weight: 4 };
    if (check.id === "maxMainCount") return { ...check, weight: 3 };
    if (check.id === "maxSupplementCount") return { ...check, weight: 3 };
    if (check.id === "requiredCategories") return { ...check, weight: 4 };
    if (check.id === "avoidHeavy") return { ...check, weight: 4 };
    return { ...check, weight: 3 };
  });

  const maxWeight = weightedChecks.reduce((sum, check) => sum + check.weight, 0);
  const earnedWeight = weightedChecks.reduce(
    (sum, check) => sum + (check.passed ? check.weight : 0),
    0
  );

  return Math.round((earnedWeight / maxWeight) * 30);
}

export function getFoodSelectionBlockReason(
  customer: Customer,
  selectedFoods: Food[],
  food: Food
): string | null {
  const selectedFoodCount = selectedFoods.filter((selectedFood) => selectedFood.id === food.id).length;
  if (selectedFoodCount >= food.maxQuantity) {
    return "この食材は売り切れです";
  }

  if (typeof customer.rules.maxItems === "number" && selectedFoods.length >= customer.rules.maxItems) {
    return `この注文では${customer.rules.maxItems}品までです`;
  }

  if (
    typeof customer.rules.maxSupplementCount === "number" &&
    (food.isSupplement || food.category === "support") &&
    countSupplementFoods(selectedFoods) >= customer.rules.maxSupplementCount
  ) {
    return `補助食品は${customer.rules.maxSupplementCount}回までです`;
  }

  if (
    typeof customer.rules.maxMainCount === "number" &&
    food.category === "main" &&
    countMainFoods(selectedFoods) >= customer.rules.maxMainCount
  ) {
    return `主菜は${customer.rules.maxMainCount}品までです`;
  }

  return null;
}

export function getSelectionLimitMessages(customer: Customer, selectedFoods: Food[]): string[] {
  const messages: string[] = [];

  if (typeof customer.rules.maxItems === "number" && selectedFoods.length >= customer.rules.maxItems) {
    messages.push(`この注文では${customer.rules.maxItems}品までです。`);
  }

  if (
    typeof customer.rules.maxSupplementCount === "number" &&
    countSupplementFoods(selectedFoods) >= customer.rules.maxSupplementCount
  ) {
    messages.push(`補助食品は${customer.rules.maxSupplementCount}回までです。`);
  }

  if (
    typeof customer.rules.maxMainCount === "number" &&
    countMainFoods(selectedFoods) >= customer.rules.maxMainCount
  ) {
    messages.push(`主菜は${customer.rules.maxMainCount}品までです。`);
  }

  return messages;
}

export function getBalanceScore(_customer: Customer, selectedFoods: Food[]): number {
  if (selectedFoods.length === 0) return 0;

  const categories = new Set(selectedFoods.map((food) => food.category));
  const hasMain = categories.has("main");
  const hasSide = categories.has("side");
  const hasDrinkOrSupport = categories.has("drink") || categories.has("support");
  const allSameCategory = categories.size === 1 && selectedFoods.length >= 2;
  const heavyCount = selectedFoods.filter((food) => food.weightLevel === "heavy").length;

  let score = 4;
  if (hasMain && hasSide) score += 4;
  if (hasDrinkOrSupport && selectedFoods.length >= 2) score += 1;
  if (categories.size >= 3) score += 1;
  if (allSameCategory) score -= 3;
  if (heavyCount >= 2) score -= 2;

  return Math.max(0, Math.min(10, score));
}

export function getGradeFromScore(totalScore: number): Grade {
  if (totalScore >= 90) return "S";
  if (totalScore >= 75) return "A";
  if (totalScore >= 60) return "B";
  if (totalScore >= 45) return "C";
  return "D";
}

export function getResultBreakdown(customer: Customer, selectedFoods: Food[]): ResultBreakdown {
  const target = customer.mealTargetProtein;
  const total = getSelectedProteinTotal(selectedFoods);
  const diff = getProteinDiff(target, total);
  const proteinScore = getProteinScore(target, total);
  const ruleScore = getRuleScore(customer, selectedFoods);
  const balanceScore = getBalanceScore(customer, selectedFoods);
  const totalScore = proteinScore + ruleScore + balanceScore;
  const ruleChecks = getRuleCheckItems(customer, selectedFoods);
  const matchedChecks = ruleChecks.filter((check) => check.passed).map((check) => check.label);
  const failedChecks = ruleChecks.filter((check) => !check.passed).map((check) => check.label);

  if (diff === 0) {
    matchedChecks.unshift(`目標${formatProtein(target)}にぴったり`);
  } else {
    failedChecks.unshift(
      diff > 0
        ? `目標より${formatProtein(Math.abs(diff))}多い`
        : `目標まで${formatProtein(Math.abs(diff))}足りない`
    );
  }

  if (balanceScore >= 8) {
    matchedChecks.push("主菜と副菜のバランスがよい");
  } else if (selectedFoods.length > 0) {
    failedChecks.push("定食バランスをもう少し整えたい");
  }

  return {
    proteinScore,
    ruleScore,
    balanceScore,
    totalScore,
    matchedChecks,
    failedChecks
  };
}

export function getFinalGrade(params: {
  target: number;
  total: number;
  hasViolation: boolean;
}): Grade {
  const absDiff = Math.abs(params.total - params.target);
  const baseGrade = getGradeByDiff(absDiff);

  if (!params.hasViolation) {
    return baseGrade;
  }

  return downgradeGrade(baseGrade, 1);
}

export function getGradeLabel(grade: Grade): string {
  return GRADE_INFO[grade].label;
}

export function getRandomResultComment(grade: Grade): string {
  const comments = RESULT_COMMENTS[grade];
  return comments[0];
}

export function getRemainingProtein(target: number, total: number): number {
  return target - total;
}

export function getProgressPercent(target: number, total: number): number {
  if (target <= 0) return 0;
  return Math.min(Math.round((total / target) * 100), 150);
}

export function createQuizChoices(correctAnswer: number): number[] {
  const candidates = [
    correctAnswer - 24,
    correctAnswer - 16,
    correctAnswer - 8,
    correctAnswer,
    correctAnswer + 8,
    correctAnswer + 16,
    correctAnswer + 24
  ].filter((value) => value > 0);

  const unique = Array.from(new Set(candidates));
  const wrongChoices = unique.filter((value) => value !== correctAnswer);

  const selectedWrong = wrongChoices
    .sort((a, b) => Math.abs(a - correctAnswer) - Math.abs(b - correctAnswer))
    .slice(0, 3);

  return [...selectedWrong, correctAnswer].sort((a, b) => a - b);
}

export function formatProtein(value: number): string {
  return `${value}g`;
}
