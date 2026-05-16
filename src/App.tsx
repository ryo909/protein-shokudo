import { useMemo, useState } from "react";
import { CUSTOMERS } from "./data/customers";
import { FOODS } from "./data/foods";
import type { Food, Grade, ScreenName } from "./types";
import {
  createQuizChoices,
  getBannedFoods,
  getDailyProteinTarget,
  getFoodSelectionBlockReason,
  getGradeFromScore,
  getProteinDiff,
  getResultBreakdown,
  getSelectedProteinTotal,
  hasBannedFood
} from "./lib/game";
import HomeScreen from "./screens/HomeScreen";
import OrderScreen from "./screens/OrderScreen";
import QuizScreen from "./screens/QuizScreen";
import KitchenScreen from "./screens/KitchenScreen";
import ResultScreen from "./screens/ResultScreen";
import FoodDictionaryScreen from "./screens/FoodDictionaryScreen";
import HowToScreen from "./screens/HowToScreen";

const gradeRank: Record<Grade, number> = { S: 5, A: 4, B: 3, C: 2, D: 1 };

function getFoodsByIds(ids: string[]): Food[] {
  return ids
    .map((id) => FOODS.find((food) => food.id === id))
    .filter((food): food is Food => Boolean(food));
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenName>("home");
  const [returnScreen, setReturnScreen] = useState<ScreenName>("home");
  const [currentCustomerIndex, setCurrentCustomerIndex] = useState(0);
  const [selectedFoodIds, setSelectedFoodIds] = useState<string[]>([]);
  const [quizSelectedAnswer, setQuizSelectedAnswer] = useState<number | null>(null);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [sessionVisitors, setSessionVisitors] = useState(0);
  const [sessionBestGrade, setSessionBestGrade] = useState<Grade | null>(null);

  const customer = CUSTOMERS[currentCustomerIndex] ?? CUSTOMERS[0];
  const dailyTarget = getDailyProteinTarget(customer);
  const selectedFoods = useMemo(() => getFoodsByIds(selectedFoodIds), [selectedFoodIds]);
  const total = getSelectedProteinTotal(selectedFoods);
  const violation = hasBannedFood(customer, selectedFoods);
  const bannedFoods = getBannedFoods(customer, selectedFoods);
  const resultBreakdown = getResultBreakdown(customer, selectedFoods);
  const finalGrade = getGradeFromScore(resultBreakdown.totalScore);
  const diff = getProteinDiff(customer.mealTargetProtein, total);
  const quizChoices = useMemo(() => createQuizChoices(dailyTarget), [dailyTarget]);

  const resetRound = () => {
    setSelectedFoodIds([]);
    setQuizSelectedAnswer(null);
    setQuizAnswered(false);
  };

  const goHome = () => {
    resetRound();
    setCurrentScreen("home");
  };

  const startSession = () => {
    setCurrentCustomerIndex(0);
    resetRound();
    setCurrentScreen("order");
  };

  const openDictionary = () => {
    setReturnScreen(currentScreen);
    setCurrentScreen("dictionary");
  };

  const openHowTo = () => {
    setReturnScreen(currentScreen);
    setCurrentScreen("howto");
  };

  const handleQuizSelect = (answer: number) => {
    setQuizSelectedAnswer(answer);
    setQuizAnswered(true);
  };

  const addFood = (foodId: string) => {
    const food = FOODS.find((item) => item.id === foodId);
    if (!food) return;

    setSelectedFoodIds((ids) => {
      const currentFoods = getFoodsByIds(ids);
      if (getFoodSelectionBlockReason(customer, currentFoods, food)) {
        return ids;
      }

      return [...ids, foodId];
    });
  };

  const removeSelectedFood = (index: number) => {
    setSelectedFoodIds((ids) => ids.filter((_, itemIndex) => itemIndex !== index));
  };

  const serveMeal = () => {
    if (selectedFoodIds.length === 0) return;
    setSessionVisitors((count) => count + 1);
    setSessionBestGrade((best) =>
      best === null || gradeRank[finalGrade] > gradeRank[best] ? finalGrade : best
    );
    setCurrentScreen("result");
  };

  const nextCustomer = () => {
    resetRound();
    if (currentCustomerIndex >= CUSTOMERS.length - 1) {
      setCurrentCustomerIndex(0);
      setCurrentScreen("home");
      return;
    }
    setCurrentCustomerIndex((index) => index + 1);
    setCurrentScreen("order");
  };

  const retryCustomer = () => {
    resetRound();
    setCurrentScreen("order");
  };

  if (currentScreen === "home") {
    return (
      <HomeScreen
        visitors={sessionVisitors}
        bestGrade={sessionBestGrade}
        foodCount={FOODS.length}
        onStart={startSession}
        onDictionary={openDictionary}
        onHowTo={openHowTo}
      />
    );
  }

  if (currentScreen === "order") {
    return (
      <OrderScreen
        customer={customer}
        customerNumber={currentCustomerIndex + 1}
        customerCount={CUSTOMERS.length}
        dailyTarget={dailyTarget}
        onBack={goHome}
        onAccept={() => setCurrentScreen("quiz")}
      />
    );
  }

  if (currentScreen === "quiz") {
    return (
      <QuizScreen
        customer={customer}
        dailyTarget={dailyTarget}
        choices={quizChoices}
        selectedAnswer={quizSelectedAnswer}
        answered={quizAnswered}
        onBack={() => setCurrentScreen("order")}
        onSelect={handleQuizSelect}
        onNext={() => setCurrentScreen("kitchen")}
      />
    );
  }

  if (currentScreen === "kitchen") {
    return (
      <KitchenScreen
        customer={customer}
        foods={FOODS}
        selectedFoods={selectedFoods}
        total={total}
        bannedFoods={bannedFoods}
        hasViolation={violation}
        onBack={() => setCurrentScreen("quiz")}
        onAddFood={addFood}
        onRemoveFood={removeSelectedFood}
        onServe={serveMeal}
      />
    );
  }

  if (currentScreen === "result") {
    return (
      <ResultScreen
        customer={customer}
        selectedFoods={selectedFoods}
        target={customer.mealTargetProtein}
        total={total}
        diff={diff}
        grade={finalGrade}
        breakdown={resultBreakdown}
        bannedFoods={bannedFoods}
        hasViolation={violation}
        onNext={nextCustomer}
        onRetry={retryCustomer}
        onDictionary={openDictionary}
        onHome={goHome}
      />
    );
  }

  if (currentScreen === "dictionary") {
    return <FoodDictionaryScreen foods={FOODS} onBack={() => setCurrentScreen(returnScreen)} />;
  }

  return <HowToScreen onBack={() => setCurrentScreen(returnScreen)} />;
}
