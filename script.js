const traitLabels = {
  bravery: "勇気",
  discipline: "規律",
  compassion: "慈愛",
  cunning: "策略",
  curiosity: "探究心",
  freedom: "自由",
  ambition: "野心",
  harmony: "協調",
  instinct: "本能",
  pragmatism: "実利",
};

const archetypes = [
  {
    id: "hero",
    name: "勇者",
    emblem: "勇",
    catchphrase: "仲間を照らし、前に進ませる先導者",
    description:
      "困難の前で逃げず、人のために一歩を踏み出せるタイプです。自分ひとりの勝利より、仲間全体の希望を守る行動に価値を感じます。",
    strengths: ["先頭に立つ覚悟がある", "理想と現実の両方を見失いにくい", "仲間の士気を引き上げられる"],
    role: "強い責任感でパーティーをまとめ、危機の場面で流れを変える役回りが向いています。",
    caution: "背負い込みすぎると判断が重くなります。周囲に頼る余白を持つと安定します。",
    imagePath: "images/hero.png",
    weights: { bravery: 1.9, discipline: 1.1, compassion: 1.2, harmony: 1.1, ambition: 0.5 },
  },
  {
    id: "mage",
    name: "魔法使い",
    emblem: "魔",
    catchphrase: "知識と集中力で局面を変える研究者",
    description:
      "物事の仕組みを理解し、正確な知識で優位を作るタイプです。直感だけで動くより、情報を集めてから最適な一手を選びたがります。",
    strengths: ["未知への探究心が強い", "理屈を組み立てて突破口を探せる", "長期的な成長に投資できる"],
    role: "情報収集、分析、後方からの大技など、準備を活かして戦況を変える立ち位置と相性が良いです。",
    caution: "考えすぎて動きが遅れることがあります。十分な情報がなくても動く練習が有効です。",
    imagePath: "images/mage.png",
    weights: { curiosity: 1.9, discipline: 0.9, ambition: 0.7, pragmatism: 0.4 },
  },
  {
    id: "warrior",
    name: "戦士",
    emblem: "戦",
    catchphrase: "鍛錬と胆力で正面突破する実戦家",
    description:
      "基礎を積み上げ、目の前の課題に真正面からぶつかるタイプです。派手さより再現性を重視し、確実に勝てる形を作ります。",
    strengths: ["粘り強く努力を継続できる", "土壇場でも腹を括りやすい", "現場で必要な力を素直に磨ける"],
    role: "前線維持、壁役、着実なダメージ担当など、パーティーの基盤になる立ち回りに向いています。",
    caution: "正攻法に寄りすぎると柔軟性を失います。別解を試す余地を残すと幅が広がります。",
    imagePath: "images/warrior.png",
    weights: { bravery: 1.5, discipline: 1.6, pragmatism: 0.9, ambition: 0.4 },
  },
  {
    id: "priest",
    name: "僧侶",
    emblem: "僧",
    catchphrase: "人を整え、長く戦える場を作る支援役",
    description:
      "誰かの痛みや疲れに敏感で、支えることに自然と意識が向くタイプです。自分が目立つより、全体が崩れないことを優先します。",
    strengths: ["相手の状態変化に気づきやすい", "場の空気を落ち着かせられる", "継続戦に強い安心感を作れる"],
    role: "回復、支援、精神的なクッション役など、パーティーの安定を支える役割に向いています。",
    caution: "譲りすぎると自分の負担が増えます。守る範囲に優先順位をつけると続けやすくなります。",
    imagePath: "images/priest.png",
    weights: { compassion: 1.9, harmony: 1.5, discipline: 0.8, instinct: 0.3 },
  },
  {
    id: "jester",
    name: "遊び人",
    emblem: "遊",
    catchphrase: "自由な発想で停滞を壊すトリックスター",
    description:
      "型にはまらず、その場の空気や偶然を味方にするタイプです。真面目に詰めるだけでは出ない突破口を、軽やかな発想で生み出します。",
    strengths: ["場をほぐすユーモアがある", "発想の飛躍が大きい", "失敗を引きずりにくい"],
    role: "停滞した空気の打破、奇襲、予想外の発案など、流れを変える役回りが得意です。",
    caution: "自由さが行きすぎると信頼を落とします。ここぞで締める姿勢を見せると評価が安定します。",
    imagePath: "images/jester.png",
    weights: { freedom: 1.9, curiosity: 0.9, harmony: 0.5, instinct: 0.4 },
  },
  {
    id: "thief",
    name: "盗賊",
    emblem: "盗",
    catchphrase: "状況を読み、最短距離で成果を取る実務家",
    description:
      "正面突破にこだわらず、勝ち筋がある場所を素早く見つけるタイプです。危険や無駄を減らしながら目的達成に近づけます。",
    strengths: ["観察力と判断の切り替えが速い", "リスクを見積もるのが得意", "少ない手札でも道を作れる"],
    role: "索敵、罠解除、潜入、交渉の裏取りなど、前に出すぎず成果を取る立ち回りに向いています。",
    caution: "合理性が強すぎると冷たく見えます。意図を共有すると信頼を得やすくなります。",
    imagePath: "images/thief.png",
    weights: { cunning: 1.9, freedom: 0.9, pragmatism: 1.1, ambition: 0.7 },
  },
  {
    id: "tamer",
    name: "魔物使い",
    emblem: "使",
    catchphrase: "異質な存在とも関係を築ける共感型の調停者",
    description:
      "普通なら距離を置くものにも関心を持ち、理解しようとするタイプです。相手の性質を見極め、敵味方の境界を柔らかくします。",
    strengths: ["相手の個性を受け止められる", "生き物や空気の変化に敏感", "独自の信頼関係を築ける"],
    role: "召喚やテイムだけでなく、交渉や調停、現場の機微を読む役割と相性が良いです。",
    caution: "共感しすぎると線引きが曖昧になります。守るべきルールを先に決めると安定します。",
    imagePath: "images/tamer.png",
    weights: { instinct: 1.9, compassion: 1.0, freedom: 0.8, cunning: 0.4, bravery: 0.2 },
  },
  {
    id: "merchant",
    name: "商人",
    emblem: "商",
    catchphrase: "価値を見抜き、勝てる流れを作る交渉家",
    description:
      "人・物・情報の流れを見て、どこに価値が生まれるかを判断できるタイプです。勝ちを偶然に任せず、条件そのものを整えます。",
    strengths: ["損得と持続性の両方を見られる", "交渉や調整の視点がある", "成果を再現可能な仕組みに変えられる"],
    role: "資源管理、売買、交渉、拠点づくりなど、パーティー全体を豊かにする立ち回りに向いています。",
    caution: "効率重視が先行すると夢のない印象になります。数字の先にある目的も示すと強いです。",
    imagePath: "images/merchant.png",
    weights: { pragmatism: 1.8, ambition: 1.4, harmony: 0.6, cunning: 0.4 },
  },
  {
    id: "spellblade",
    name: "魔法戦士",
    emblem: "魔戦",
    catchphrase: "理論と実戦を両立させる万能型",
    description:
      "知識だけ、腕力だけでは満足せず、複数の強みを組み合わせて戦うタイプです。器用貧乏ではなく、複合力で勝ち筋を作ります。",
    strengths: ["学んだことを現場で試せる", "近距離と遠距離の感覚を行き来できる", "変化に合わせて戦い方を切り替えられる"],
    role: "前線支援、穴埋め、状況対応など、どこでも戦える柔軟なプレイヤーとして力を発揮します。",
    caution: "全部を高水準にしようとすると負荷が大きくなります。勝ち筋を決めて配分すると伸びます。",
    imagePath: "images/spellblade.png",
    weights: { bravery: 1.2, discipline: 1.2, curiosity: 1.1, pragmatism: 0.7 },
  },
  {
    id: "sage",
    name: "賢者",
    emblem: "賢",
    catchphrase: "知恵と慈しみで全体最適を描く助言者",
    description:
      "物事を広い視野で見て、短期の勝ち負けより長く続く正解を探すタイプです。知識を独占せず、人のために使う姿勢が特徴です。",
    strengths: ["複数の視点を同時に扱える", "感情と論理のバランスが良い", "長期戦略や助言に強い"],
    role: "参謀、研究、後方支援、意思決定の補佐など、全体を見渡すポジションに向いています。",
    caution: "俯瞰しすぎると現場感覚が薄れます。実地で手を動かす時間も確保すると説得力が増します。",
    imagePath: "images/sage.png",
    weights: { curiosity: 1.5, compassion: 0.9, harmony: 1.0, discipline: 0.8, pragmatism: 0.5 },
  },
];

const questions = [
  {
    text: "仲間と移動中、突然トラブルが起きました。最初に取りやすい行動は？",
    options: [
      { text: "自分が前に出て、まず突破口を作る", effects: { bravery: 2, discipline: 1, harmony: 1 } },
      { text: "状況を整理して、安全に対処できる手順を考える", effects: { discipline: 1, pragmatism: 2 } },
      { text: "困っている人がいないか確認し、支えに回る", effects: { compassion: 2, harmony: 1 } },
      { text: "別ルートや抜け道がないか素早く探す", effects: { cunning: 2, freedom: 1 } },
    ],
  },
  {
    text: "冒険を終えたあと、いちばん嬉しい報酬は？",
    options: [
      { text: "皆から信頼されるような活躍の証", effects: { bravery: 1, ambition: 2 } },
      { text: "珍しい知識や魔法の手がかり", effects: { curiosity: 2, discipline: 1 } },
      { text: "仲間との絆が深まった実感", effects: { compassion: 1, harmony: 2 } },
      { text: "今後に使える資金や有利な取引先", effects: { pragmatism: 2, ambition: 1 } },
    ],
  },
  {
    text: "何も予定がない一日、自然と選びやすい過ごし方は？",
    options: [
      { text: "地道な鍛錬や基礎練習を積む", effects: { discipline: 2, bravery: 1 } },
      { text: "本や資料を読み、知識を深める", effects: { curiosity: 2, discipline: 1 } },
      { text: "あてもなく歩き回り、面白い場所を探す", effects: { freedom: 2, instinct: 1 } },
      { text: "祭りや遊び場など、にぎやかな場所へ向かう", effects: { freedom: 2, harmony: 1 } },
    ],
  },
  {
    text: "市場で迷子の子どもを見つけました。どう動きますか？",
    options: [
      { text: "すぐに保護して、親探しを始める", effects: { compassion: 2, harmony: 1 } },
      { text: "人の流れや店の位置を見て、効率よく探す", effects: { pragmatism: 2, cunning: 1 } },
      { text: "目立つ場所に出て、周囲を巻き込みながら探す", effects: { bravery: 1, harmony: 2 } },
      { text: "動物や周囲の気配も頼りに居場所を絞る", effects: { instinct: 2, compassion: 1 } },
    ],
  },
  {
    text: "自分の長所として、もっともしっくり来るのは？",
    options: [
      { text: "迷いがある場面でも決断できる", effects: { bravery: 2, ambition: 1 } },
      { text: "相手や状況の読みが鋭い", effects: { cunning: 2, curiosity: 1 } },
      { text: "知識をつないで新しい発想ができる", effects: { curiosity: 2, ambition: 1 } },
      { text: "場の空気を整え、衝突を減らせる", effects: { compassion: 1, harmony: 2 } },
    ],
  },
  {
    text: "ルールや決まりごとに対する感覚は？",
    options: [
      { text: "基本は守るべきものだと思う", effects: { discipline: 2, harmony: 1 } },
      { text: "目的に合うなら柔軟に扱う", effects: { pragmatism: 1, cunning: 1, freedom: 1 } },
      { text: "窮屈なら破ってでも面白さを優先したい", effects: { freedom: 2, cunning: 1 } },
      { text: "人を守れるルールなら従いたい", effects: { compassion: 1, bravery: 1, discipline: 1 } },
    ],
  },
  {
    text: "未知の遺跡に入ったとき、最初に気になるのは？",
    options: [
      { text: "罠や仕掛けがどこにあるか", effects: { cunning: 2, discipline: 1 } },
      { text: "壁画や古代文字の意味", effects: { curiosity: 2, discipline: 1 } },
      { text: "奥へ進めば何があるのかという高揚感", effects: { bravery: 2, freedom: 1 } },
      { text: "この場所に宿る生き物や気配", effects: { instinct: 2, curiosity: 1 } },
    ],
  },
  {
    text: "チーム戦で自然と担いがちな役割は？",
    options: [
      { text: "皆を引っ張るリーダー役", effects: { bravery: 2, harmony: 1 } },
      { text: "後ろから支えて穴を埋める役", effects: { compassion: 2, discipline: 1 } },
      { text: "前線で切り込む主戦力", effects: { bravery: 2, discipline: 1 } },
      { text: "交渉や調整で流れを作る役", effects: { pragmatism: 2, harmony: 1 } },
    ],
  },
  {
    text: "人間関係で衝突が起きたとき、どう収めたいですか？",
    options: [
      { text: "真正面から本音をぶつけて決着させる", effects: { bravery: 2, harmony: 1 } },
      { text: "全員の利得を整理して落としどころを探す", effects: { pragmatism: 2, compassion: 1 } },
      { text: "冗談や遊び心で空気を柔らかくする", effects: { freedom: 1, harmony: 2 } },
      { text: "相手の弱点や本音を見抜いて主導権を取る", effects: { cunning: 2, ambition: 1 } },
    ],
  },
  {
    text: "もしひとつだけ特別な力を得られるなら？",
    options: [
      { text: "仲間を守り切れる強い加護", effects: { compassion: 2, bravery: 1 } },
      { text: "世界の仕組みを理解する知性", effects: { curiosity: 2, harmony: 1 } },
      { text: "一撃で戦況をひっくり返す攻撃力", effects: { bravery: 2, pragmatism: 1 } },
      { text: "生き物と深く通じ合える感覚", effects: { instinct: 2, compassion: 1 } },
    ],
  },
  {
    text: "お金や報酬に対する感覚に近いのは？",
    options: [
      { text: "必要なときに困らない程度には確保したい", effects: { pragmatism: 2, discipline: 1 } },
      { text: "面白い経験や旅にどんどん使いたい", effects: { freedom: 2, curiosity: 1 } },
      { text: "困っている人や仲間のためにも使いたい", effects: { compassion: 2, harmony: 1 } },
      { text: "装備や研究など、自分の成長に投資したい", effects: { ambition: 1, curiosity: 1, discipline: 1 } },
    ],
  },
  {
    text: "信頼していた相手に裏切られたら、どう考えますか？",
    options: [
      { text: "それでも自分の信念は曲げない", effects: { bravery: 2, harmony: 1 } },
      { text: "なぜそうしたか、真意を見抜こうとする", effects: { cunning: 2, compassion: 1 } },
      { text: "感情より先に被害を止めることを優先する", effects: { discipline: 2, pragmatism: 1 } },
      { text: "痛みはあるが、次に生かせる学びも拾う", effects: { curiosity: 1, freedom: 1, harmony: 1 } },
    ],
  },
  {
    text: "誰かに教える立場になったときのやり方は？",
    options: [
      { text: "まず自分がやって見せる", effects: { bravery: 1, discipline: 2 } },
      { text: "理屈や仕組みから丁寧に説明する", effects: { curiosity: 2, compassion: 1 } },
      { text: "相手の性格を見て教え方を変える", effects: { compassion: 2, instinct: 1 } },
      { text: "楽しめる形にして飽きさせない", effects: { freedom: 2, harmony: 1 } },
    ],
  },
  {
    text: "見たことのない魔物に遭遇しました。最初の反応は？",
    options: [
      { text: "危険ならすぐ戦えるよう構える", effects: { bravery: 2, discipline: 1 } },
      { text: "相手の様子を見て、接点がないか探る", effects: { instinct: 2, compassion: 1 } },
      { text: "特徴や習性を分析して理解したい", effects: { curiosity: 2, cunning: 1 } },
      { text: "この出会いをどう活用できるか考える", effects: { pragmatism: 2, ambition: 1 } },
    ],
  },
  {
    text: "自分にとって怖いのは、どちらかと言えばどれですか？",
    options: [
      { text: "守りたい相手を守れないこと", effects: { compassion: 2, bravery: 1 } },
      { text: "可能性や学べる余地が閉ざされること", effects: { curiosity: 2, freedom: 1 } },
      { text: "力不足で正面から勝てないこと", effects: { discipline: 1, bravery: 1, ambition: 1 } },
      { text: "手札がなくなって追い詰められること", effects: { cunning: 2, pragmatism: 1 } },
    ],
  },
  {
    text: "計画が崩れたとき、一番取りやすい立て直し方は？",
    options: [
      { text: "もう一度前に出て流れを引き戻す", effects: { bravery: 2, ambition: 1 } },
      { text: "原因を整理して、新しい手順を組み直す", effects: { discipline: 1, curiosity: 1, pragmatism: 1 } },
      { text: "別ルートを即興で探し、切り替える", effects: { freedom: 2, cunning: 1 } },
      { text: "仲間の状態を立て直してから再挑戦する", effects: { compassion: 2, harmony: 1 } },
    ],
  },
  {
    text: "お祭りの出し物をひとつ任されるなら？",
    options: [
      { text: "剣術や力比べの舞台", effects: { bravery: 2, discipline: 1 } },
      { text: "占いや知恵比べのコーナー", effects: { curiosity: 2, harmony: 1 } },
      { text: "珍しい生き物と触れ合える場所", effects: { instinct: 2, freedom: 1 } },
      { text: "人を集めて盛り上げる屋台や商売", effects: { pragmatism: 2, freedom: 1 } },
    ],
  },
  {
    text: "一緒に旅をする相手に求めたい資質は？",
    options: [
      { text: "いざという時に覚悟を決められること", effects: { bravery: 2, discipline: 1 } },
      { text: "人に優しく、思いやりがあること", effects: { compassion: 2, harmony: 1 } },
      { text: "頭の回転が速く、抜け道を見つけられること", effects: { cunning: 2, curiosity: 1 } },
      { text: "好奇心が強く、新しい景色を楽しめること", effects: { freedom: 1, curiosity: 2 } },
    ],
  },
  {
    text: "あなたにとって『成功した冒険』とは？",
    options: [
      { text: "皆を導き、無事に帰ってこられること", effects: { bravery: 2, harmony: 1 } },
      { text: "世界や真理に一歩近づけること", effects: { curiosity: 2, ambition: 1 } },
      { text: "自分らしく自由に動けたと感じること", effects: { freedom: 2, instinct: 1 } },
      { text: "しっかり利益や成果が積み上がること", effects: { pragmatism: 2, ambition: 1 } },
    ],
  },
  {
    text: "最後の決戦で、もっとも自分らしい立ち回りは？",
    options: [
      { text: "先頭に立って士気を高める", effects: { bravery: 2, harmony: 1 } },
      { text: "戦況を読み、魔法と武技を織り交ぜて穴を開ける", effects: { bravery: 1, curiosity: 1, discipline: 1 } },
      { text: "回復や祈りで仲間を支え続ける", effects: { compassion: 2, discipline: 1 } },
      { text: "敵の裏をかいて要所を崩す", effects: { cunning: 2, freedom: 1 } },
    ],
  },
];

const screens = {
  intro: document.getElementById("intro-screen"),
  quiz: document.getElementById("quiz-screen"),
  result: document.getElementById("result-screen"),
};

const startButton = document.getElementById("start-button");
const backButton = document.getElementById("back-button");
const nextButton = document.getElementById("next-button");
const restartButton = document.getElementById("restart-button");
const questionText = document.getElementById("question-text");
const progressLabel = document.getElementById("progress-label");
const progressFill = document.getElementById("progress-fill");
const optionList = document.getElementById("option-list");

const resultName = document.getElementById("result-name");
const resultCatch = document.getElementById("result-catch");
const resultDescription = document.getElementById("result-description");
const resultVisual = document.getElementById("result-visual");
const resultStrengths = document.getElementById("result-strengths");
const resultRole = document.getElementById("result-role");
const resultCaution = document.getElementById("result-caution");
const rankingList = document.getElementById("ranking-list");
const traitList = document.getElementById("trait-list");

const state = {
  currentIndex: 0,
  answers: Array(questions.length).fill(null),
};

function createEmblemMarkup(archetype) {
  return `<div class="result-emblem">${archetype.emblem}</div>`;
}

function buildImageCandidates(imagePath) {
  if (!imagePath) {
    return [];
  }

  const extensionIndex = imagePath.lastIndexOf(".");
  if (extensionIndex === -1) {
    return [imagePath];
  }

  const basePath = imagePath.slice(0, extensionIndex);
  const preferredExtension = imagePath.slice(extensionIndex);
  const extensions = [preferredExtension, ".webp", ".jpg", ".jpeg", ".png"];

  return [...new Set(extensions)].map((extension) => `${basePath}${extension}`);
}

function renderArchetypeVisual(archetype) {
  const candidates = buildImageCandidates(archetype.imagePath);
  resultVisual.innerHTML = createEmblemMarkup(archetype);

  if (candidates.length === 0) {
    return;
  }

  const image = new Image();
  image.className = "result-image";
  image.alt = `${archetype.name}のイメージ`;

  let candidateIndex = 0;

  const tryNextImage = () => {
    if (candidateIndex >= candidates.length) {
      return;
    }

    image.src = candidates[candidateIndex];
    candidateIndex += 1;
  };

  image.addEventListener("load", () => {
    resultVisual.innerHTML = "";
    resultVisual.appendChild(image);
  });

  image.addEventListener("error", tryNextImage);
  tryNextImage();
}

function showScreen(name) {
  Object.entries(screens).forEach(([key, element]) => {
    element.classList.toggle("hidden", key !== name);
  });
}

function renderQuestion() {
  const question = questions[state.currentIndex];
  const selectedIndex = state.answers[state.currentIndex];
  const progress = ((state.currentIndex + 1) / questions.length) * 100;

  progressLabel.textContent = `第${state.currentIndex + 1}問 / ${questions.length}問`;
  questionText.textContent = question.text;
  progressFill.style.width = `${progress}%`;
  optionList.innerHTML = "";

  question.options.forEach((option, optionIndex) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-button";
    button.innerHTML = `
      <span class="option-label">${String.fromCharCode(65 + optionIndex)}</span>
      <span class="option-text">${option.text}</span>
    `;

    if (selectedIndex === optionIndex) {
      button.classList.add("selected");
    }

    button.addEventListener("click", () => {
      state.answers[state.currentIndex] = optionIndex;
      renderQuestion();
    });

    optionList.appendChild(button);
  });

  backButton.disabled = state.currentIndex === 0;
  nextButton.disabled = selectedIndex === null;
  nextButton.textContent = state.currentIndex === questions.length - 1 ? "結果を見る" : "次へ";
}

function sumTraits() {
  return state.answers.reduce((traits, selectedIndex, questionIndex) => {
    if (selectedIndex === null) {
      return traits;
    }

    const effects = questions[questionIndex].options[selectedIndex].effects;
    Object.entries(effects).forEach(([trait, value]) => {
      traits[trait] = (traits[trait] || 0) + value;
    });
    return traits;
  }, {});
}

function calculateRanking(traits) {
  return archetypes
    .map((archetype) => {
      const score = Object.entries(archetype.weights).reduce((total, [trait, weight]) => {
        return total + (traits[trait] || 0) * weight;
      }, 0);

      return { ...archetype, score };
    })
    .sort((left, right) => right.score - left.score);
}

function getDominantTraits(traits, archetype) {
  return Object.entries(archetype.weights)
    .map(([trait, weight]) => ({
      label: traitLabels[trait],
      contribution: (traits[trait] || 0) * weight,
    }))
    .filter((entry) => entry.contribution > 0)
    .sort((left, right) => right.contribution - left.contribution)
    .slice(0, 3);
}

function renderResult() {
  const traits = sumTraits();
  const ranking = calculateRanking(traits);
  const top = ranking[0];
  const dominantTraits = getDominantTraits(traits, top);
  const maxScore = ranking[0].score || 1;

  resultName.textContent = top.name;
  resultCatch.textContent = top.catchphrase;
  resultDescription.textContent = `${top.description} あなたの回答では、特に ${dominantTraits
    .map((trait) => trait.label)
    .join("・")} の傾向が強く表れました。`;
  resultRole.textContent = top.role;
  resultCaution.textContent = top.caution;

  resultStrengths.innerHTML = "";
  top.strengths.forEach((strength) => {
    const item = document.createElement("li");
    item.textContent = strength;
    resultStrengths.appendChild(item);
  });

  traitList.innerHTML = "";
  dominantTraits.forEach((trait) => {
    const chip = document.createElement("span");
    chip.className = "trait-chip";
    chip.textContent = trait.label;
    traitList.appendChild(chip);
  });

  renderArchetypeVisual(top);

  rankingList.innerHTML = "";
  ranking.slice(0, 3).forEach((entry) => {
    const ratio = Math.round((entry.score / maxScore) * 100);
    const item = document.createElement("div");
    item.className = "ranking-item";
    item.innerHTML = `
      <div class="ranking-name">${entry.name}</div>
      <div class="ranking-bar"><div class="ranking-bar-fill" style="width: ${ratio}%"></div></div>
      <div class="ranking-score">${ratio}%</div>
    `;
    rankingList.appendChild(item);
  });
}

function startQuiz() {
  state.currentIndex = 0;
  state.answers = Array(questions.length).fill(null);
  showScreen("quiz");
  renderQuestion();
}

startButton.addEventListener("click", startQuiz);

backButton.addEventListener("click", () => {
  if (state.currentIndex === 0) {
    return;
  }

  state.currentIndex -= 1;
  renderQuestion();
});

nextButton.addEventListener("click", () => {
  if (state.answers[state.currentIndex] === null) {
    return;
  }

  if (state.currentIndex === questions.length - 1) {
    renderResult();
    showScreen("result");
    return;
  }

  state.currentIndex += 1;
  renderQuestion();
});

restartButton.addEventListener("click", () => {
  showScreen("intro");
});
