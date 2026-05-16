import type { Grade, GradeInfo } from "../types";

export const APP_COPY = {
  appName: "プロテイン食堂",
  welcome: "いらっしゃいませ",
  catchphrase:
    "体重を見て、活動量を読んで、注文条件に合うぴったり定食を出す食堂ゲーム。",
  shortConcept:
    "お客さんに合わせて、量も条件もちょうどいいタンパク質定食を作ろう。",
  footerNotice:
    "このアプリは栄養学習を目的としたゲームです。表示される必要量や食品のタンパク質量は、学習しやすいように簡略化した目安です。",
  fullNotice:
    "このアプリは栄養学習を目的としたゲームです。表示される必要量や食品のタンパク質量は、学習しやすいように簡略化した目安です。持病、腎臓病、妊娠中、食事制限中、成長期の子どもなど、個別の栄養管理が必要な場合は医師・管理栄養士に相談してください。"
};

export const NAV_COPY = {
  home: "ホーム",
  order: "注文",
  quiz: "計算",
  kitchen: "食材選択",
  result: "結果",
  dictionary: "食材図鑑",
  howto: "遊び方"
};

export const HOME_COPY = {
  mainCta: "今日の営業をはじめる",
  dictionaryCta: "食材図鑑",
  howToCta: "遊び方",
  todayRecordTitle: "本日の成績",
  visitors: "来店数",
  bestGrade: "最高評価",
  dictionaryCount: "図鑑",
  ownerCommentTitle: "店長のひとこと",
  ownerComments: [
    "あと5gを制する者が、食堂を制す。",
    "主力だけでは定食は完成しない。微調整こそ厨房の魂だ。",
    "筋肉はうるさくない。ただ、数字には正直だ。",
    "迷ったら、まず目標を見る。次に冷蔵庫を見る。",
    "卵、納豆、牛乳。小さな食材ほど最後に効く。"
  ],
  todaySpecialTitle: "本日の看板食材",
  todaySpecialText: "鶏むね肉 +20g / 主力として頼れる一品"
};

export const ORDER_COPY = {
  screenTitle: "注文を受ける",
  customerLabel: "来店客",
  profileTitle: "お客さん情報",
  weight: "体重",
  activity: "活動",
  factor: "係数",
  mealScene: "今回の食事",
  target: "目標",
  condition: "条件",
  cta: "注文を受ける",
  dailyTargetLabel: "1日の目安",
  mealTargetLabel: "今回の目標",
  orderPointsTitle: "今回の注文ポイント"
};

export const QUIZ_COPY = {
  screenTitle: "タンパク計算",
  questionPrefix: "1日の目安は？",
  formulaLabel: "計算式",
  answerLabel: "答えを選ぶ",
  correct: "正解！",
  incorrect: "惜しい！",
  explanationPrefix: "今回の計算",
  nextCta: "定食を作る",
  mealTargetIntro: "今回の食事では、この量を目指しましょう。",
  quizTip:
    "まずは体重 × 活動係数。細かい栄養計算ではなく、ゲーム用の目安として考えます。"
};

export const KITCHEN_COPY = {
  screenTitle: "定食を作る",
  target: "目標",
  current: "現在",
  remaining: "あと",
  over: "多め",
  trayTitle: "定食盆",
  emptyTray: "食材を選ぶと、ここに並びます。",
  chooseFoods: "食材を選ぶ",
  serveCta: "提供する",
  perfect: "ぴったり！",
  almost: "あと少し",
  tooMuch: "少し多めです",
  removeHint: "選んだ食材はタップで外せます。",
  bannedWarning: "条件に合わない食材が入っています。注文内容を確認しましょう。",
  noFoodWarning: "まだ食材が選ばれていません。"
};

export const RESULT_COPY = {
  screenTitle: "評定",
  targetProtein: "目標タンパク質",
  servedProtein: "提供タンパク質",
  diff: "誤差",
  customerComment: "お客さんの反応",
  learningMemo: "学習メモ",
  selectedMeal: "今回の定食",
  nextCustomerCta: "次のお客さん",
  retryCta: "もう一度",
  dictionaryCta: "食材図鑑を見る",
  backHomeCta: "ホームへ",
  violationTitle: "注文条件の確認",
  violationComment:
    "条件に合わない食材が入っています。タンパク質量だけでなく、お客さんの注文内容も大切です。"
};

export const DICTIONARY_COPY = {
  screenTitle: "食材図鑑",
  description:
    "食材ごとのタンパク質量を覚えると、ぴったり定食が作りやすくなります。",
  proteinLabel: "タンパク質",
  tagLabel: "タグ",
  hintLabel: "使いどころ",
  backCta: "戻る"
};

export const HOWTO_COPY = {
  screenTitle: "遊び方",
  intro:
    "プロテイン食堂は、お客さんに合わせてタンパク質量を計算し、注文条件に合う定食を作るゲームです。",
  stepsTitle: "基本の流れ",
  steps: [
    "お客さんの体重と活動量を見る",
    "体重 × 活動係数で1日の目安を計算する",
    "今回の食事目標を確認する",
    "食材カードを選んで目標タンパク質量に近づける",
    "肉なし、軽め、主力1品などの注文条件も満たす",
    "タンパク質量、注文適合、定食バランスの合計で評価が決まる"
  ],
  ruleTitle: "評価ルール",
  tipsTitle: "厨房のコツ",
  tips: [
    "あと5gなら卵やチーズが便利です。",
    "あと10gなら豆腐や枝豆が使いやすいです。",
    "20gほしい時は鶏むね肉、ステーキ、プロテインが候補です。",
    "主力カードで大きく足して、微調整カードで仕上げるとぴったりを狙いやすいです。",
    "同じ食材には残り数があります。連打ではなく、組み合わせで考えましょう。",
    "タンパク質量だけでなく、肉なし・魚なし・軽めなどの条件も確認しましょう。"
  ],
  noticeTitle: "注意書き"
};

export const GRADE_INFO: Record<Grade, GradeInfo> = {
  S: {
    grade: "S",
    label: "神定食",
    diffRangeLabel: "誤差0g",
    stampText: "神定食",
    shortComment: "完璧です。"
  },
  A: {
    grade: "A",
    label: "ほぼ完璧定食",
    diffRangeLabel: "誤差1〜2g",
    stampText: "良定食",
    shortComment: "ほぼ完璧です。"
  },
  B: {
    grade: "B",
    label: "合格定食",
    diffRangeLabel: "誤差3〜5g",
    stampText: "合格",
    shortComment: "いい感じです。"
  },
  C: {
    grade: "C",
    label: "惜しい定食",
    diffRangeLabel: "誤差6〜10g",
    stampText: "惜しい",
    shortComment: "少しズレています。"
  },
  D: {
    grade: "D",
    label: "筋肉会議中",
    diffRangeLabel: "誤差11g以上",
    stampText: "会議中",
    shortComment: "だいぶズレています。"
  }
};

export const RESULT_COMMENTS: Record<Grade, string[]> = {
  S: [
    "完璧です。筋肉が静かにスタンディングオベーションしています。",
    "数字が美しい。これは食事ではなく、方程式です。",
    "過不足なし。タンパク質が定時退社しました。",
    "今、私の上腕二頭筋が会釈しました。",
    "体重と活動量をここまで理解されるとは。"
  ],
  A: [
    "ほぼ完璧です。筋肉が小さくうなずいています。",
    "いいですね。あと一歩で神定食でした。",
    "かなり近いです。厨房に安心感があります。",
    "この誤差なら、筋肉も前向きに受け止めています。",
    "惜しい。でもかなり信頼できる定食です。"
  ],
  B: [
    "いい感じです。あと少しで神定食でした。",
    "合格です。筋肉もおおむね納得しています。",
    "悪くありません。次は微調整でさらに上を狙えそうです。",
    "ちゃんと考えられた定食です。あと一押し。",
    "厨房の方向性は合っています。最後の数gが勝負です。"
  ],
  C: [
    "惜しいです。筋肉が厨房で作戦会議を始めました。",
    "方向性は見えますが、少しズレています。",
    "あと何gかを見ながら、調整食材を使うと良さそうです。",
    "気持ちは届いています。数字はもう少し詰めたいです。",
    "惜しい定食です。卵や豆腐で調整できたかもしれません。"
  ],
  D: [
    "だいぶズレています。筋肉会議中です。",
    "タンパク質の着地点を見失っています。",
    "これはこれで食事ですが、注文とは少し違うようです。",
    "筋肉が議事録を取り始めました。再検討しましょう。",
    "まずは目標と現在の差を見て、主力か調整かを選びましょう。"
  ]
};

export const DIFF_HINTS = {
  perfect: "ぴったりです。まさに神定食。",
  littleShort: "少し足りません。卵やチーズなどの微調整カードが使えるかもしれません。",
  short: "まだ足りません。主力カードを足すか、10g前後の食材を考えてみましょう。",
  littleOver: "少し多めです。選んだ食材を1つ外して調整できるかもしれません。",
  over: "かなり多めです。主力カードを入れすぎていないか確認しましょう。"
};

export const EMPTY_STATES = {
  tray: "まだ定食盆は空です。",
  dictionary: "食材データがありません。",
  selectedMeal: "食材が選ばれていません。"
};

export const ERROR_COPY = {
  noCustomer: "お客さん情報が見つかりませんでした。",
  noFoods: "食材データが見つかりませんでした。",
  unknown: "エラーが発生しました。もう一度お試しください。"
};
