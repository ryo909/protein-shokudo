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

export type Food = {
  id: string;
  name: string;
  icon: string;
  protein: number;
  tags: FoodTag[];
  tagLabels: string[];
  role: FoodRole;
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

export type ScreenName =
  | "home"
  | "order"
  | "quiz"
  | "kitchen"
  | "result"
  | "dictionary"
  | "howto";
