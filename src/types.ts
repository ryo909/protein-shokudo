export type ActivityType = "low" | "normal" | "light" | "training" | "athlete";

export type FoodTag =
  | "egg"
  | "soy"
  | "meat"
  | "fish"
  | "dairy"
  | "plant"
  | "supplement"
  | "breakfast"
  | "light"
  | "main"
  | "adjust"
  | "japanese"
  | "convenient"
  | "satisfying"
  | "highProtein";

export type FoodRole = "adjuster" | "main" | "light" | "support";

export type FoodCategory = "main" | "side" | "drink" | "support";

export type WeightLevel = "light" | "normal" | "heavy";

export type CustomerRule = {
  bannedTags?: FoodTag[];
  preferredTags?: FoodTag[];
  requiredTags?: FoodTag[];
  minRequiredTagMatches?: number;
  maxItems?: number;
  maxMainCount?: number;
  maxSupplementCount?: number;
  requiredCategories?: FoodCategory[];
  avoidHeavy?: boolean;
};

export type Food = {
  id: string;
  name: string;
  icon: string;
  protein: number;
  tags: FoodTag[];
  tagLabels: string[];
  role: FoodRole;
  category: FoodCategory;
  maxQuantity: number;
  weightLevel: WeightLevel;
  isSupplement?: boolean;
  shortDescription: string;
  description: string;
  hint: string;
};

export type Customer = {
  id: string;
  name: string;
  title: string;
  icon: string;
  weightKg: number;
  activity: ActivityType;
  mealScene: string;
  mealTargetProtein: number;
  line: string;
  conditionTags: string[];
  bannedFoodTags?: FoodTag[];
  preferFoodTags?: FoodTag[];
  dislikeFoodTags?: FoodTag[];
  rules: CustomerRule;
  lesson: string;
  successHint: string;
};

export type Grade = "S" | "A" | "B" | "C" | "D";

export type GradeInfo = {
  grade: Grade;
  label: string;
  diffRangeLabel: string;
  stampText: string;
  shortComment: string;
};

export type RuleCheck = {
  id: string;
  label: string;
  passed: boolean;
  isViolation?: boolean;
};

export type ResultBreakdown = {
  proteinScore: number;
  ruleScore: number;
  balanceScore: number;
  totalScore: number;
  matchedChecks: string[];
  failedChecks: string[];
};

export type ScreenName =
  | "home"
  | "order"
  | "quiz"
  | "kitchen"
  | "result"
  | "dictionary"
  | "howto";
