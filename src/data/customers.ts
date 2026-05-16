import type { ActivityType, Customer } from "../types";

export const ACTIVITY_FACTORS: Record<ActivityType, number> = {
  low: 0.8,
  normal: 1.0,
  light: 1.2,
  training: 1.6,
  athlete: 1.8
};

export const ACTIVITY_LABELS: Record<ActivityType, string> = {
  low: "低め",
  normal: "ふつう",
  light: "軽い運動",
  training: "筋トレ",
  athlete: "アスリート"
};

export const ACTIVITY_DESCRIPTIONS: Record<ActivityType, string> = {
  low: "座り仕事や在宅中心など、活動量が少なめの想定です。",
  normal: "一般的な日常活動をしている想定です。",
  light: "散歩、軽い運動、ランニングなどがある想定です。",
  training: "筋トレやジム通いをしている想定です。",
  athlete: "部活や競技など、運動量が多い想定です。"
};

export const CUSTOMERS: Customer[] = [
  {
    id: "remote-worker",
    name: "佐藤さん",
    title: "在宅ワーカー",
    icon: "💻",
    weightKg: 60,
    activity: "low",
    mealScene: "昼食",
    mealTargetProtein: 20,
    line: "一日中座ってたんですが、せめてタンパク質だけはちゃんとしたいです。",
    conditionTags: ["軽め", "昼食", "運動少なめ"],
    preferFoodTags: ["light", "soy", "breakfast"],
    rules: {
      maxItems: 3,
      preferredTags: ["light", "soy"],
      avoidHeavy: true
    },
    lesson:
      "活動量が低い人は、筋トレ中の人ほど多くはありません。ただし食事が偏ると不足しやすいので、軽めのタンパク源が便利です。",
    successHint:
      "鶏むね肉1つで20gにするか、豆腐10g＋納豆8g＋少量調整で近づけると作りやすいです。"
  },
  {
    id: "gym-beginner",
    name: "田中さん",
    title: "筋トレ初心者",
    icon: "💪",
    weightKg: 70,
    activity: "training",
    mealScene: "夕食",
    mealTargetProtein: 40,
    line: "今日からジムに通い始めました。筋肉に失礼のない夕食をお願いします。",
    conditionTags: ["筋トレ", "夕食", "しっかり"],
    preferFoodTags: ["main", "highProtein", "meat"],
    rules: {
      requiredTags: ["main"],
      minRequiredTagMatches: 1,
      maxSupplementCount: 1,
      maxItems: 4
    },
    lesson:
      "筋トレ中は、健康維持より多めにタンパク質を考えることがあります。主力食材と微調整食材を組み合わせましょう。",
    successHint:
      "鶏むね肉20g＋納豆8g＋牛乳7g＋卵5gで40g。主力1つに調整食材を足すのがコツです。"
  },
  {
    id: "diet-light",
    name: "鈴木さん",
    title: "ダイエット中",
    icon: "🥗",
    weightKg: 55,
    activity: "light",
    mealScene: "夕食",
    mealTargetProtein: 30,
    line: "カロリーは気になるけど、筋肉まで減らしたくないんです。",
    conditionTags: ["軽め", "ダイエット中", "ステーキなし"],
    bannedFoodTags: ["satisfying"],
    preferFoodTags: ["light", "main", "soy"],
    rules: {
      bannedTags: ["satisfying"],
      preferredTags: ["light", "soy", "highProtein"],
      maxItems: 4,
      avoidHeavy: true
    },
    lesson:
      "ダイエット中でもタンパク質を意識すると、食事の満足感や筋肉維持の考え方につながります。ゲーム内では軽めの食材が高評価です。",
    successHint:
      "鶏むね肉20g＋豆腐10gでぴったり30g。軽めで作るなら魚や大豆も便利です。"
  },
  {
    id: "club-student",
    name: "山本くん",
    title: "部活帰り",
    icon: "🏃",
    weightKg: 62,
    activity: "athlete",
    mealScene: "夕食",
    mealTargetProtein: 45,
    line: "練習終わりです。今なら給食室ごと食べられます。",
    conditionTags: ["部活帰り", "しっかり", "プロテイン1回まで"],
    preferFoodTags: ["main", "highProtein", "satisfying"],
    rules: {
      requiredTags: ["main"],
      minRequiredTagMatches: 1,
      maxItems: 5,
      maxSupplementCount: 1
    },
    lesson:
      "活動量が高い人は、1食でもある程度しっかりしたタンパク質が必要になることがあります。",
    successHint:
      "鶏むね肉20g＋鮭18g＋牛乳7gで45g。大きいカードを組み合わせると作りやすいです。"
  },
  {
    id: "breakfast-skipper",
    name: "高橋さん",
    title: "朝食抜きがちな会社員",
    icon: "☕",
    weightKg: 68,
    activity: "normal",
    mealScene: "朝食",
    mealTargetProtein: 25,
    line: "朝はいつもコーヒーだけです。今日は人間として立て直したいです。",
    conditionTags: ["朝食", "肉なし", "軽め"],
    bannedFoodTags: ["meat"],
    preferFoodTags: ["breakfast", "dairy", "soy", "adjust"],
    rules: {
      bannedTags: ["meat"],
      preferredTags: ["breakfast", "dairy", "adjust", "soy"],
      maxItems: 4
    },
    lesson:
      "朝食は少量タンパク質の組み合わせが便利です。卵・納豆・牛乳・ヨーグルトは調整役として使いやすいです。",
    successHint:
      "卵5g＋納豆8g＋牛乳7g＋チーズ5gで25g。朝食系の小さいカードを重ねましょう。"
  },
  {
    id: "fish-lover",
    name: "まどかさん",
    title: "魚好き",
    icon: "🐟",
    weightKg: 52,
    activity: "normal",
    mealScene: "昼食",
    mealTargetProtein: 30,
    line: "肉より魚派です。海の方向からタンパク質をお願いします。",
    conditionTags: ["肉なし", "魚OK", "和食寄り"],
    bannedFoodTags: ["meat"],
    preferFoodTags: ["fish", "japanese", "soy"],
    rules: {
      bannedTags: ["meat"],
      requiredTags: ["fish"],
      minRequiredTagMatches: 1,
      maxItems: 4
    },
    lesson:
      "肉を使わなくても、魚・大豆・卵・乳製品でタンパク質を組み立てられます。",
    successHint:
      "鮭18g＋納豆8g＋チーズ5gで31g。魚を主力にして、調整食材を足すと狙いやすいです。"
  },
  {
    id: "plant-based",
    name: "森さん",
    title: "植物性中心",
    icon: "🫘",
    weightKg: 58,
    activity: "normal",
    mealScene: "昼食",
    mealTargetProtein: 28,
    line: "今日は植物性中心でお願いします。豆たちの可能性を信じています。",
    conditionTags: ["肉なし", "魚なし", "植物性中心"],
    bannedFoodTags: ["meat", "fish"],
    preferFoodTags: ["soy", "plant", "light"],
    rules: {
      bannedTags: ["meat", "fish"],
      requiredTags: ["soy"],
      minRequiredTagMatches: 2,
      maxItems: 4
    },
    lesson:
      "植物性中心の場合、大豆系の食材が主力になります。豆腐・納豆・枝豆を組み合わせるとまとまった量を作れます。",
    successHint:
      "豆腐10g＋納豆8g＋枝豆10gで28g。大豆チームの連携が光ります。"
  },
  {
    id: "runner",
    name: "近藤さん",
    title: "ランナー",
    icon: "👟",
    weightKg: 64,
    activity: "light",
    mealScene: "昼食",
    mealTargetProtein: 35,
    line: "走ったあとです。胃袋に優しいけど、ちゃんと強い感じでお願いします。",
    conditionTags: ["軽い運動", "重すぎない", "昼食"],
    preferFoodTags: ["light", "fish", "main"],
    dislikeFoodTags: ["satisfying"],
    rules: {
      preferredTags: ["light", "fish"],
      avoidHeavy: true,
      maxItems: 4,
      maxMainCount: 1
    },
    lesson:
      "軽い運動でも、普段よりやや多めにタンパク質を意識する場面があります。",
    successHint:
      "鶏むね肉20g＋豆腐10g＋卵5gで35g。重すぎない主力＋軽めカードが便利です。"
  },
  {
    id: "protein-only",
    name: "斎藤さん",
    title: "プロテイン頼り",
    icon: "🥤",
    weightKg: 75,
    activity: "training",
    mealScene: "夕食",
    mealTargetProtein: 40,
    line: "全部プロテインでいいです。噛むことを引退したい。",
    conditionTags: ["筋トレ", "プロテインOK", "食材も使う"],
    preferFoodTags: ["supplement", "main", "highProtein"],
    rules: {
      maxSupplementCount: 1,
      requiredTags: ["main"],
      minRequiredTagMatches: 1,
      maxItems: 4
    },
    lesson:
      "プロテインは便利ですが、食事からタンパク質を取る感覚も大切です。ゲーム内では食材との組み合わせが高評価になります。",
    successHint:
      "プロテイン20g＋鶏むね肉20gで40g。補助カードと食材を組み合わせましょう。"
  },
  {
    id: "owner-test",
    name: "店長",
    title: "まかない試験",
    icon: "👨‍🍳",
    weightKg: 60,
    activity: "normal",
    mealScene: "まかない",
    mealTargetProtein: 30,
    line: "説明はいらん。30gのまかないを作れ。筋肉は数字に正直だ。",
    conditionTags: ["試験", "ぴったり狙い", "自由"],
    preferFoodTags: ["adjust", "main"],
    rules: {
      maxItems: 3
    },
    lesson:
      "食材の数字を覚えてくると、ぴったり定食が作りやすくなります。",
    successHint:
      "鶏むね肉20g＋豆腐10g、またはツナ15g＋豆腐10g＋卵5gで30gです。"
  }
];
