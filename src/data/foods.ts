import type { Food } from "../types";

export const FOODS: Food[] = [
  {
    id: "egg",
    name: "卵",
    icon: "🥚",
    protein: 5,
    tags: ["egg", "breakfast", "adjust"],
    tagLabels: ["微調整", "朝食", "万能"],
    role: "adjuster",
    category: "side",
    maxQuantity: 2,
    weightLevel: "light",
    shortDescription: "あと5gを埋める定番カード。",
    description:
      "あと少し足りない時に便利な5g調整カード。朝食にも定食にも入れやすく、ぴったり狙いで活躍します。",
    hint: "あと5gなら卵。迷ったら最後の調整役に使いやすい食材です。"
  },
  {
    id: "natto",
    name: "納豆",
    icon: "🫘",
    protein: 8,
    tags: ["soy", "plant", "breakfast", "adjust", "japanese"],
    tagLabels: ["大豆", "和食", "調整"],
    role: "adjuster",
    category: "side",
    maxQuantity: 1,
    weightLevel: "light",
    shortDescription: "8gを足せる和食の調整役。",
    description:
      "8gという絶妙な数字で、ぴったり調整に強い和食カード。卵、豆腐、牛乳と組み合わせやすいです。",
    hint: "あと8gなら納豆。和食っぽい注文にも合わせやすいです。"
  },
  {
    id: "tofu",
    name: "豆腐",
    icon: "◻️",
    protein: 10,
    tags: ["soy", "plant", "light", "japanese"],
    tagLabels: ["大豆", "軽め", "植物性"],
    role: "light",
    category: "side",
    maxQuantity: 1,
    weightLevel: "light",
    shortDescription: "10gをきれいに足せる軽めカード。",
    description:
      "10gを足せる扱いやすい大豆カード。軽めの食事、植物性中心、肉なし条件で使いやすい食材です。",
    hint: "あと10gなら豆腐。軽めにまとめたい時にも便利です。"
  },
  {
    id: "milk",
    name: "牛乳",
    icon: "🥛",
    protein: 7,
    tags: ["dairy", "breakfast", "adjust"],
    tagLabels: ["乳製品", "朝食", "調整"],
    role: "adjuster",
    category: "drink",
    maxQuantity: 1,
    weightLevel: "light",
    shortDescription: "朝食に使いやすい7gカード。",
    description:
      "朝食や軽食で使いやすい7gカード。卵や納豆と組み合わせると、20g台の朝食を作りやすくなります。",
    hint: "あと7gなら牛乳。朝食ステージでかなり使いやすいです。"
  },
  {
    id: "yogurt",
    name: "ヨーグルト",
    icon: "🥣",
    protein: 6,
    tags: ["dairy", "breakfast", "light", "adjust"],
    tagLabels: ["乳製品", "朝食", "軽め"],
    role: "adjuster",
    category: "side",
    maxQuantity: 1,
    weightLevel: "light",
    shortDescription: "軽く6g足せる朝食カード。",
    description:
      "軽めに6g足せる調整カード。朝食、軽食、ダイエット中の注文と相性がよい食材です。",
    hint: "あと6gならヨーグルト。軽め条件で便利です。"
  },
  {
    id: "cheese",
    name: "チーズ",
    icon: "🧀",
    protein: 5,
    tags: ["dairy", "adjust", "satisfying"],
    tagLabels: ["微調整", "乳製品", "満足"],
    role: "adjuster",
    category: "side",
    maxQuantity: 2,
    weightLevel: "normal",
    shortDescription: "卵と同じ5g調整カード。",
    description:
      "卵と同じく5gを足せる調整カード。少し満足感を足したい時や、あと一歩でぴったりの時に使えます。",
    hint: "あと5gならチーズも候補。卵と同じ調整幅です。"
  },
  {
    id: "chicken",
    name: "鶏むね肉",
    icon: "🍗",
    protein: 20,
    tags: ["meat", "main", "highProtein"],
    tagLabels: ["主力", "高タンパク", "筋トレ"],
    role: "main",
    category: "main",
    maxQuantity: 1,
    weightLevel: "normal",
    shortDescription: "20gを一気に足せる主力カード。",
    description:
      "一気に20g足せる主力カード。筋トレ客、ダイエット中の人、しっかり食べたい注文で特に活躍します。",
    hint: "20gほしいなら鶏むね肉。主力として最初に置きやすいです。"
  },
  {
    id: "salmon",
    name: "鮭",
    icon: "🐟",
    protein: 18,
    tags: ["fish", "main", "japanese"],
    tagLabels: ["魚", "主力", "和食"],
    role: "main",
    category: "main",
    maxQuantity: 1,
    weightLevel: "normal",
    shortDescription: "魚系の18g主力カード。",
    description:
      "魚系の主力カード。肉なし条件でも使いやすく、鶏むね肉とは少し違う18gという数字でパズルに変化を出します。",
    hint: "18g足したい時は鮭。卵5gや牛乳7gと合わせると調整しやすいです。"
  },
  {
    id: "tuna",
    name: "ツナ",
    icon: "🥫",
    protein: 15,
    tags: ["fish", "main", "convenient", "light"],
    tagLabels: ["魚", "便利", "主力"],
    role: "main",
    category: "main",
    maxQuantity: 1,
    weightLevel: "light",
    shortDescription: "15gを足せる便利カード。",
    description:
      "15g足せる便利カード。コンビニ風の食事や、30g前後を作りたい時に使いやすい食材です。",
    hint: "15gならツナ。豆腐10gや卵5gと合わせると30gを作りやすいです。"
  },
  {
    id: "steak",
    name: "ステーキ",
    icon: "🥩",
    protein: 20,
    tags: ["meat", "main", "satisfying", "highProtein"],
    tagLabels: ["主力", "満足", "肉"],
    role: "main",
    category: "main",
    maxQuantity: 1,
    weightLevel: "heavy",
    shortDescription: "満足感のある20gカード。",
    description:
      "満足度の高い20gカード。しっかり食べたい注文に合いますが、軽め条件や肉なし条件では注意が必要です。",
    hint: "20gほしい時の肉系主力。ただし軽め注文では使いすぎ注意。"
  },
  {
    id: "edamame",
    name: "枝豆",
    icon: "🫛",
    protein: 10,
    tags: ["soy", "plant", "light", "japanese"],
    tagLabels: ["大豆", "植物性", "軽め"],
    role: "light",
    category: "side",
    maxQuantity: 1,
    weightLevel: "light",
    shortDescription: "植物性で10g足せるカード。",
    description:
      "植物性で10g足せるカード。肉なし・魚なし条件で便利。豆腐や納豆と組み合わせると植物性中心の定食を作れます。",
    hint: "植物性中心なら枝豆。豆腐10gと合わせると20gを作れます。"
  },
  {
    id: "protein",
    name: "プロテイン",
    icon: "🥤",
    protein: 20,
    tags: ["supplement", "main", "highProtein", "convenient"],
    tagLabels: ["補助", "便利", "使いすぎ注意"],
    role: "support",
    category: "support",
    maxQuantity: 1,
    weightLevel: "light",
    isSupplement: true,
    shortDescription: "便利な20g補助カード。",
    description:
      "便利に20g足せる補助カード。ただし食堂ゲームとしては、食材と組み合わせた方が高評価になりやすいです。",
    hint: "20gを一気に足せる便利カード。頼りすぎず、食材と組み合わせましょう。"
  }
];

export const FOOD_TAG_LABELS: Record<string, string> = {
  egg: "卵",
  soy: "大豆",
  meat: "肉",
  fish: "魚",
  dairy: "乳製品",
  plant: "植物性",
  supplement: "補助",
  breakfast: "朝食",
  light: "軽め",
  main: "主力",
  adjust: "微調整",
  japanese: "和食",
  convenient: "便利",
  satisfying: "満足",
  highProtein: "高タンパク"
};
