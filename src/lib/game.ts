import type { Customer, Food, Grade } from "../types";
import { ACTIVITY_FACTORS } from "../data/customers";
import { GRADE_INFO, RESULT_COMMENTS } from "../data/copy";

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
  if (!customer.bannedFoodTags || customer.bannedFoodTags.length === 0) {
    return false;
  }

  return selectedFoods.some((food) =>
    food.tags.some((tag) => customer.bannedFoodTags?.includes(tag))
  );
}

export function getBannedFoods(customer: Customer, selectedFoods: Food[]): Food[] {
  if (!customer.bannedFoodTags || customer.bannedFoodTags.length === 0) {
    return [];
  }

  return selectedFoods.filter((food) =>
    food.tags.some((tag) => customer.bannedFoodTags?.includes(tag))
  );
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
