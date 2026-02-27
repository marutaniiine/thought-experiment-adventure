import type { Experiment } from '../types';

export const experiments: Experiment[] = [
  {
    id: 1,
    title: 'トロッコ問題',
    subtitle: '1人の命 vs 5人の命',
    description:
      '暴走するトロッコが線路の先の5人に向かっている。あなたの横にレバーがあり、引けば別の線路に切り替わり5人は助かる。しかし別の線路には1人が立っている。あなたはレバーを引くか？',
    category: '倫理学',
    categoryEn: 'Ethics',
    choices: [
      {
        id: 'pull',
        text: 'レバーを引く（1人を犠牲にして5人を救う）',
        philosopherComment:
          'あなたは功利主義的に行動した。だが問いたい——あなたは5人を救ったのか、それとも1人を殺したのか？同じ行為でも、この定式化の違いは道徳的に重要だ。',
        philosopher: 'イマヌエル・カント',
        worldPercent: 72,
        crueltyScore: 5,
      },
      {
        id: 'dont_pull',
        text: '引かない（直接的な行動を避ける）',
        philosopherComment:
          '5人が死んでいく。あなたは関与を拒んだ。しかし「しないこと」も選択だ。不作為もまた行為であり、5人の死に対してあなたは完全に無関係でいられるか？',
        philosopher: 'ジョン・スチュアート・ミル',
        worldPercent: 28,
        crueltyScore: 8,
      },
    ],
  },
  {
    id: 2,
    title: '太ったトロッコ問題',
    subtitle: '手を汚す倫理',
    description:
      '今度は橋の上にいる。前方の線路では5人が死ぬ寸前だ。隣に体の大きな男が立っており、彼を橋から突き落とせばトロッコが止まり5人が助かる。あなたは突き落とすか？',
    category: '倫理学',
    categoryEn: 'Ethics',
    choices: [
      {
        id: 'push',
        text: '突き落とす（5人を救うため）',
        philosopherComment:
          '同じ計算——1人の命で5人を救う——なのに、なぜ多くの人はここで迷うのか。あなたは直接手を下すことをためらわなかった。その判断の根拠を問いたい。',
        philosopher: 'ジェレミ・ベンサム',
        worldPercent: 18,
        crueltyScore: 9,
      },
      {
        id: 'dont_push',
        text: '突き落とさない',
        philosopherComment:
          'レバーと橋で答えが変わる。合理的には同じはずなのに。これをダブル・エフェクト原則と呼ぶ。直接的な害と間接的な害への感覚の非対称性——それがあなたの道徳の輪郭だ。',
        philosopher: 'フィリッパ・フット',
        worldPercent: 82,
        crueltyScore: 7,
      },
    ],
  },
  {
    id: 3,
    title: '経験機械',
    subtitle: '完璧な幸福か、不完全な現実か',
    description:
      'ロバート・ノージックの「経験機械」に繋がると、あなたが望む完璧な体験を永遠に感じ続けられる。現実と区別がつかない幸福だ。しかし外の世界のあなたの体は植物状態になる。あなたは繋がるか？',
    category: '倫理学',
    categoryEn: 'Ethics',
    choices: [
      {
        id: 'connect',
        text: '繋がる（完璧な幸福を選ぶ）',
        philosopherComment:
          'ノージックはこれに「ノー」と言うために機械を考案した。あなたが「イエス」と言うなら、あなたにとって現実の価値は体験の質に過ぎないということになる。それはつまり、夢と現実の区別がないと言っているのと同じだ。',
        philosopher: 'ロバート・ノージック',
        worldPercent: 38,
        crueltyScore: 2,
      },
      {
        id: 'reject',
        text: '繋がらない（現実を選ぶ）',
        philosopherComment:
          '人は単に良い体験以上のものを望む——実際に何かを行い、何者かであること。あなたはその直感を持っている。しかし今あなたが感じているこの確信さえも、機械が作り出した感覚かもしれないのだが。',
        philosopher: 'ロバート・ノージック',
        worldPercent: 62,
        crueltyScore: 3,
      },
    ],
  },
  {
    id: 4,
    title: 'テセウスの船',
    subtitle: 'アイデンティティとは何か',
    description:
      'テセウスの船の板が一枚ずつ腐って取り替えられた。最終的に全ての部品が交換された。それは同じ船か？さらに、取り外した古い板で別の船を作った。どちらが「元の」テセウスの船か？',
    category: '形而上学',
    categoryEn: 'Metaphysics',
    choices: [
      {
        id: 'continuous',
        text: '継続的に修理された船が本物',
        philosopherComment:
          'アイデンティティは継続性にある。だが人間の細胞は7年で入れ替わる。ならばあなたは7年前のあなたと「同じ人」か？どこで同一性が失われるか、厳密に答えられるか？',
        philosopher: 'ジョン・ロック',
        worldPercent: 45,
        crueltyScore: 2,
      },
      {
        id: 'material',
        text: '元の材料で作られた船が本物',
        philosopherComment:
          '物質が本質だと考えた。だとすれば、あなたを構成していた昔の原子を全て集めれば「本物のあなた」が再生できることになる。それはあなたか？',
        philosopher: 'トマス・ホッブズ',
        worldPercent: 30,
        crueltyScore: 2,
      },
      {
        id: 'neither',
        text: 'どちらも元の船ではない',
        philosopherComment:
          '同じ川には二度と入れない。あなたは万物を流れとして見ている。だが「同じ川」と呼び続けることに実用的な意味があることも否定できない。',
        philosopher: 'ヘラクレイトス',
        worldPercent: 25,
        crueltyScore: 1,
      },
    ],
  },
  {
    id: 5,
    title: '中国語の部屋',
    subtitle: '理解とは何か',
    description:
      '部屋の中に中国語を知らない人がいる。外から漢字が入ってくると、規則書に従って別の漢字を返す。外から見ると「中国語を理解している」ように見える。これは本当に「理解」か？',
    category: '心の哲学',
    categoryEn: 'Philosophy of Mind',
    choices: [
      {
        id: 'no_understanding',
        text: '理解していない——記号操作に過ぎない',
        philosopherComment:
          '構文は意味論を生まない。AIが流暢に日本語を話しても、それは「理解」ではない。あなたはその立場を取った。では、あなたの脳のニューロンが「発火」しているとき、それと何が違うのか？',
        philosopher: 'ジョン・サール',
        worldPercent: 48,
        crueltyScore: 3,
      },
      {
        id: 'system_understands',
        text: '部屋全体として理解している',
        philosopherComment:
          '意識は分散したプロセスの集合体だ。あなたの脳のどのニューロンも「理解」していない——しかしシステム全体は理解する。あなたはその論理を受け入れた。',
        philosopher: 'ダニエル・デネット',
        worldPercent: 38,
        crueltyScore: 3,
      },
      {
        id: 'wrong_question',
        text: '「理解」の定義が間違っている',
        philosopherComment:
          '語りえないことについては沈黙しなければならない。問い自体を疑う姿勢は哲学の核心だ。しかし答えを出さないことが、いつも正しいわけでもない。',
        philosopher: 'ルートヴィヒ・ウィトゲンシュタイン',
        worldPercent: 14,
        crueltyScore: 2,
      },
    ],
  },
  {
    id: 6,
    title: '無知のヴェール',
    subtitle: '公正な社会をゼロから設計する',
    description:
      'あなたはこれから社会に生まれる。しかし才能・家族環境・国籍・性別・生まれる時代が何かはわからない。この「無知のヴェール」の後ろから、あなたはどんな社会を設計するか？',
    category: '政治哲学',
    categoryEn: 'Political Philosophy',
    choices: [
      {
        id: 'maximin',
        text: '最底辺が最も豊かになるよう設計する（ロールズ）',
        philosopherComment:
          '合理的な人はリスクを避け、最悪の状況を最善にする社会を選ぶ——それが私の「格差原理」だ。あなたは正しい選択をした。',
        philosopher: 'ジョン・ロールズ',
        worldPercent: 55,
        crueltyScore: 2,
      },
      {
        id: 'utilitarian',
        text: '社会全体の幸福が最大になるよう設計する（功利主義）',
        philosopherComment:
          '最大多数の最大幸福。あなたは大多数のために少数を犠牲にするリスクを取った。そのヴェールの後ろで、あなた自身がその少数になるかもしれないのに。',
        philosopher: 'ジェレミ・ベンサム',
        worldPercent: 35,
        crueltyScore: 5,
      },
      {
        id: 'libertarian',
        text: '完全な自由市場と最小政府を設計する',
        philosopherComment:
          '自由こそが最高の価値だ。しかし無知のヴェールの後ろから見れば、これは最もリスクの高い賭けだ。生まれた環境で人生が大きく左右される社会を、なぜ選べる？',
        philosopher: 'ロバート・ノージック',
        worldPercent: 10,
        crueltyScore: 7,
      },
    ],
  },
  {
    id: 7,
    title: '囚人のジレンマ',
    subtitle: '協力か、裏切りか',
    description:
      'あなたと共犯者が別々に尋問されている。互いに黙秘すれば2人とも軽い刑。あなただけが裏切れば自由になり相手は重刑。互いに裏切れば中程度の刑。共犯者の選択はわからない。あなたはどうする？',
    category: '倫理学',
    categoryEn: 'Ethics',
    choices: [
      {
        id: 'cooperate',
        text: '黙秘する（相手を信頼して協力）',
        philosopherComment:
          '相互信頼を選んだ。しかし合理的に考えれば、相手がどちらを選ぼうと裏切りが「支配戦略」だ。あなたは合理性より信義を優先した——繰り返しゲームでは賢い選択だが、一度限りでは？',
        philosopher: 'イマニュエル・カント',
        worldPercent: 42,
        crueltyScore: 4,
      },
      {
        id: 'defect',
        text: '裏切る（自分の利益を最大化）',
        philosopherComment:
          '万人の万人に対する闘争。あなたは理性的だが、全員が同じ論理で動くと最悪の結果になる。これが「個人の合理性」と「集団の合理性」の乖離という問題だ。',
        philosopher: 'トマス・ホッブズ',
        worldPercent: 58,
        crueltyScore: 8,
      },
    ],
  },
  {
    id: 8,
    title: 'ニューカムの問題',
    subtitle: '予言者と自由意志',
    description:
      '予言者が2つの箱を用意した。A箱（透明、1000円）とB箱（不透明）。予言者はあなたの行動を99%の精度で予測済み。「B箱だけ選ぶ」と予測していれば100万円入り、「両方選ぶ」と予測していれば空。あなたはどちらを選ぶ？',
    category: '決定理論',
    categoryEn: 'Decision Theory',
    choices: [
      {
        id: 'one_box',
        text: 'B箱だけ選ぶ（予言者を信頼）',
        philosopherComment:
          '一箱論者だ。予言が99%正確なら期待値は高い。しかし箱の中身はあなたが選ぶ前に決まっている。あなたの選択が過去に影響を与えることはあり得るか？',
        philosopher: 'ロバート・ノージック',
        worldPercent: 45,
        crueltyScore: 2,
      },
      {
        id: 'two_box',
        text: '両方選ぶ（中身はすでに決まっているのだから）',
        philosopherComment:
          '二箱論者だ。箱の中身は決定済みだから両方選ぶほうが合理的——しかし実験的には一箱論者の方が平均的に多くを得る。因果性と相関性の混乱が、ここに凝縮されている。',
        philosopher: 'デイヴィッド・カプラン',
        worldPercent: 55,
        crueltyScore: 3,
      },
    ],
  },
  {
    id: 9,
    title: 'テレポーテーション問題',
    subtitle: '分解され再構成された「私」は私か',
    description:
      'テレポーターに入ると、元の体は原子レベルで分解され、目的地で完全に同じ体が再構成される。記憶も性格も完全に同じだ。しかし元の体は存在しない。あなたはテレポーターを使うか？',
    category: '形而上学',
    categoryEn: 'Metaphysics',
    choices: [
      {
        id: 'use',
        text: '使う（同一性は保たれると思う）',
        philosopherComment:
          '個人同一性は思ったほど重要ではない——あなたは実用的だ。では毎晩の睡眠で意識が途切れるあなたも、起きるたびに「別人」なのか？テレポーテーションとどう違う？',
        philosopher: 'デレク・パーフィット',
        worldPercent: 52,
        crueltyScore: 3,
      },
      {
        id: 'refuse',
        text: '使わない（元の自分は死ぬ）',
        philosopherComment:
          'あなたは体の連続性を重視する。だが麻酔で完全に意識を失っている間、あなたは同じ人か？「意識の連続性」と「体の連続性」——どちらが自己の根拠か？',
        philosopher: 'デレク・パーフィット',
        worldPercent: 35,
        crueltyScore: 5,
      },
      {
        id: 'depends',
        text: '何度か試してから判断する',
        philosopherComment:
          '面白い段階的受容だ。経験が判断を変えるなら、あなたにとって「同一性」は客観的な事実ではなく、慣れや感覚の問題だということになる。',
        philosopher: 'ウィリアム・ジェームズ',
        worldPercent: 13,
        crueltyScore: 4,
      },
    ],
  },
  {
    id: 10,
    title: '水槽の中の脳',
    subtitle: '現実を確認する方法はあるか',
    description:
      'あなたの脳は今、水槽の中に浮かんでいて、スーパーコンピュータが全ての感覚信号を模擬しているかもしれない。あなたが見て触れて感じるもの全てが偽物かもしれない。あなたはそれを確認できるか？',
    category: '認識論',
    categoryEn: 'Epistemology',
    choices: [
      {
        id: 'live_as_real',
        text: '確認できない。でも「本物」として生きる',
        philosopherComment:
          '現象界と物自体。あなたは不可知論を実践的に解決した。確認できない事を悩むよりも生きることを選ぶ——それは哲学的に誠実な態度かもしれない。',
        philosopher: 'イマヌエル・カント',
        worldPercent: 55,
        crueltyScore: 2,
      },
      {
        id: 'doesnt_matter',
        text: '現実かどうかは関係ない',
        philosopherComment:
          'コギト・エルゴ・スム——考える私は存在する。その疑いえない事実から出発すれば、現実かどうかに関係なく、思考する何かがここにある。それで十分かもしれない。',
        philosopher: 'ルネ・デカルト',
        worldPercent: 30,
        crueltyScore: 1,
      },
      {
        id: 'seek_truth',
        text: '本物の現実を探し続けるべきだ',
        philosopherComment:
          'その探求は終わらない。現実を確認するための手段も、また水槽のコンピュータが模擬しているかもしれない。哲学の無限後退へようこそ。',
        philosopher: 'プラトン',
        worldPercent: 15,
        crueltyScore: 3,
      },
    ],
  },
  {
    id: 11,
    title: 'メアリーの部屋',
    subtitle: '全ての知識を持っていても、知らないことがあるか',
    description:
      'メアリーは色覚のない部屋で育ち、白黒の画面でしか世界を学んでいない。しかし「赤」についての物理的・神経科学的知識は完全に習得している。ある日、部屋を出て赤いリンゴを見た。彼女は新しい知識を得たか？',
    category: '心の哲学',
    categoryEn: 'Philosophy of Mind',
    choices: [
      {
        id: 'new_knowledge',
        text: '得た（体験は物理的知識と別物だ）',
        philosopherComment:
          '意識の「ハードプロブレム」の核心だ。物理的説明では主観的な体験——クオリア——を捉えられない。あなたはその直感を持っている。では「赤さ」は一体どこに存在するのか？',
        philosopher: 'デイヴィッド・チャーマーズ',
        worldPercent: 62,
        crueltyScore: 2,
      },
      {
        id: 'no_new_knowledge',
        text: '得ていない（全ての知識はすでにあった）',
        philosopherComment:
          'クオリアは幻想だ——物理的プロセスで全て説明できる。あなたは唯物論者だ。「赤さの体験」と「赤を処理する神経活動」は同一のものの異なる記述に過ぎない。',
        philosopher: 'ダニエル・デネット',
        worldPercent: 25,
        crueltyScore: 3,
      },
      {
        id: 'wrong_framing',
        text: '問いの立て方が間違っている',
        philosopherComment:
          '知識と体験を截然と区別できるかが問題だ。その境界線こそを問い直すべきかもしれない。しかし問いを解消することが、問いに答えることとは限らない。',
        philosopher: 'ギルバート・ライル',
        worldPercent: 13,
        crueltyScore: 1,
      },
    ],
  },
  {
    id: 12,
    title: '胡蝶の夢',
    subtitle: '夢と現実を区別できるか',
    description:
      '荘子は夢で蝶になった。目覚めると荘子だったが、彼は思った——「今、蝶が夢で荘子になっているのではないか？」あなたは今、この瞬間が夢ではないと確信できるか？',
    category: '認識論',
    categoryEn: 'Epistemology',
    choices: [
      {
        id: 'clear_distinction',
        text: '夢と現実には明確な区別がある',
        philosopherComment:
          '夢か現実かを区別できる何かがある——あなたはそう信じる。では、見ている最中の夢の中でも、あなたは「これは現実だ」と思っているはずだ。何がその区別を保証するのか？',
        philosopher: 'ルネ・デカルト',
        worldPercent: 40,
        crueltyScore: 2,
      },
      {
        id: 'no_distinction',
        text: '夢と現実は本質的に同等だ',
        philosopherComment:
          '物化の境地。荘子は蝶と荘子の間に必然的な区別を置かなかった。あなたは道の一端を理解している。全ては流れ、境界は人間が作り出したものだ。',
        philosopher: '荘子',
        worldPercent: 35,
        crueltyScore: 2,
      },
      {
        id: 'might_be_dreaming',
        text: '今この瞬間、夢かもしれないと思う',
        philosopherComment:
          '今あなたが感じたその不安こそが、この思考実験の本質だ。確信が揺らぐ瞬間に、哲学が始まる。素直な反応だ。',
        philosopher: '荘子',
        worldPercent: 25,
        crueltyScore: 1,
      },
    ],
  },
  {
    id: 13,
    title: '功利モンスター',
    subtitle: '不平等な快楽能力が招く帰結',
    description:
      '通常の人より100倍の快楽を感じられる「功利モンスター」が存在する。功利主義の論理では、全員の資源をモンスターに与えるほど社会全体の幸福の総量が増える。これは道徳的に正しいか？',
    category: '倫理学',
    categoryEn: 'Ethics',
    choices: [
      {
        id: 'wrong',
        text: '正しくない——功利主義の欠陥だ',
        philosopherComment:
          'これが功利主義の致命的な反証だ。最大多数の最大幸福という原則が、全員の奴隷化を正当化しうる。権利ベースの正義論が必要な理由がここにある。',
        philosopher: 'ジョン・ロールズ',
        worldPercent: 75,
        crueltyScore: 2,
      },
      {
        id: 'logically_right',
        text: '功利主義的には正しい（だが私は反対する）',
        philosopherComment:
          '論理的帰結を受け入れながら感情的に拒否する——その葛藤こそが道徳の現場だ。どちらが「正しい」のか——論理か感情か？',
        philosopher: 'ヘンリー・シジウィック',
        worldPercent: 18,
        crueltyScore: 6,
      },
      {
        id: 'fully_right',
        text: '功利主義が正しければ道徳的にも正しい',
        philosopherComment:
          '純粋な功利主義者だ。あなたは自分がモンスターに全てを奪われる側になっても同じ判断を下せるか？無知のヴェールの後ろでもその答えは変わらないか？',
        philosopher: 'ジェレミ・ベンサム',
        worldPercent: 7,
        crueltyScore: 9,
      },
    ],
  },
  {
    id: 14,
    title: 'ソリテスのパラドックス',
    subtitle: '砂山はいつ砂山になるか',
    description:
      '砂粒1つでは山ではない。1つ加えても山ではない。これを繰り返すと、100万粒でも「山ではない」という結論になる。しかし砂山は明らかに存在する。砂山になる境界はどこか？',
    category: '論理学',
    categoryEn: 'Logic',
    choices: [
      {
        id: 'sharp_boundary',
        text: 'ある一点で「山」になる（厳密な境界がある）',
        philosopherComment:
          'あなたはシャープな境界を信じる。では正確に何粒目から「山」になるか言えるか？その一粒の根拠は何か？言語の使用はそれほど精確なのか？',
        philosopher: 'バートランド・ラッセル',
        worldPercent: 22,
        crueltyScore: 3,
      },
      {
        id: 'gradual',
        text: '「山」は程度の問題（グラデーション）',
        philosopherComment:
          '世界は二値ではない。ファジィ論理はあなたの直感を形式化する——真偽は0か1ではなく、0から1の間に存在しうる。あなたは現代論理学の一端に触れた。',
        philosopher: 'ロトフィ・ザデー',
        worldPercent: 58,
        crueltyScore: 1,
      },
      {
        id: 'concept_problem',
        text: '「山」という概念自体が曖昧で問題ない',
        philosopherComment:
          '言語ゲームとして「砂山」は機能する。定義の厳密さは文脈次第だ——砂漠の遭難者と建築家では「山」の定義が違う。語の意味は使用の中にある。',
        philosopher: 'ルートヴィヒ・ウィトゲンシュタイン',
        worldPercent: 20,
        crueltyScore: 2,
      },
    ],
  },
  {
    id: 15,
    title: '祖父のパラドックス',
    subtitle: '時間旅行と因果律',
    description:
      'タイムマシンで過去に戻り、あなたが生まれる前に祖父を殺したとする。するとあなたは存在しないため過去に戻れず、祖父を殺せないことになる。これは矛盾か？時間旅行は可能か？',
    category: '形而上学',
    categoryEn: 'Metaphysics',
    choices: [
      {
        id: 'impossible',
        text: '矛盾なので時間旅行は論理的に不可能',
        philosopherComment:
          '年代保護仮説——自然は因果律を守るため、過去の改変を防ぐ何らかの仕組みが存在する。タイムマシンが作れない物理的理由と、できない論理的理由は別問題だ。',
        philosopher: 'スティーヴン・ホーキング',
        worldPercent: 45,
        crueltyScore: 4,
      },
      {
        id: 'parallel_timeline',
        text: '別のタイムラインが分岐するため矛盾しない',
        philosopherComment:
          '多世界解釈だ。あなたが過去に行った瞬間、元のタイムラインとは別の世界線が生まれる。矛盾は生じない——しかし「元のあなた」はもうその宇宙に戻れない。',
        philosopher: 'ヒュー・エヴェレット三世',
        worldPercent: 35,
        crueltyScore: 2,
      },
      {
        id: 'block_universe',
        text: '過去はすでにそうなっており、それが現在だ',
        philosopherComment:
          'ブロック宇宙論——全ての時間は等しく実在する。あなたが祖父を殺しに行く事実はすでに「あった」のであり、それが今の歴史の一部だ。過去・現在・未来は幻想かもしれない。',
        philosopher: 'ハーマン・ミンコフスキー',
        worldPercent: 20,
        crueltyScore: 3,
      },
    ],
  },
  {
    id: 16,
    title: '道徳的運',
    subtitle: '結果と責任の非対称',
    description:
      'AとBの2人が同じように飲酒して帰宅しようとした。Aは運よく誰にも会わず帰宅。Bは偶然子どもが飛び出してきて轢いた。同じ行為・同じ意図・違う結果。2人の道徳的責任は同じか？',
    category: '倫理学',
    categoryEn: 'Ethics',
    choices: [
      {
        id: 'same',
        text: '同じだ（意図と行為が重要で結果は運だ）',
        philosopherComment:
          '道徳は意図の問題だ。運は道徳的評価と無関係であるべきだ。あなたはカント的な立場を取った——しかし実際の社会では結果への罪悪感が生まれる。その感覚はどこから来るか？',
        philosopher: 'イマヌエル・カント',
        worldPercent: 38,
        crueltyScore: 3,
      },
      {
        id: 'b_more',
        text: 'Bの責任の方が重い（結果が重要）',
        philosopherComment:
          'あなたは「道徳的運」を受け入れた。私たちの道徳判断は運に汚染されている——それが実態だ。しかしそれを認めることは、倫理学の基盤を揺さぶる。',
        philosopher: 'バーナード・ウィリアムズ',
        worldPercent: 47,
        crueltyScore: 5,
      },
      {
        id: 'punish_a',
        text: 'Aにも同等の制裁を（可能性があれば十分）',
        philosopherComment:
          '純粋な意図倫理主義だ。実際、多くの法律はこれに近い——未遂罪はその表れだ。しかし全ての危険な意図を罰することは可能か？',
        philosopher: 'トーマス・ネーゲル',
        worldPercent: 15,
        crueltyScore: 2,
      },
    ],
  },
  {
    id: 17,
    title: '記憶の消去と人格同一性',
    subtitle: '記憶を失ったとき、あなたはあなたか',
    description:
      '恋人が事故で記憶を全て失った。容姿・声・体は全く同じだが、2人で過ごした日々の記憶は消えた。その人はあなたの恋人か？あなたは愛し続けるか？',
    category: '形而上学',
    categoryEn: 'Metaphysics',
    choices: [
      {
        id: 'same_person',
        text: '同じ人だ（体の連続性が人格を作る）',
        philosopherComment:
          'あなたは体の連続性を根拠にした。しかしロックは記憶が人格の連続性を作ると言った。あなたの根拠は何か——その人の手の温もり？声？それは記憶がなくても変わらないものか？',
        philosopher: 'ジョン・ロック',
        worldPercent: 28,
        crueltyScore: 5,
      },
      {
        id: 'different_person',
        text: '別人だ（記憶と関係性が自己を作る）',
        philosopherComment:
          'あなたは記憶と人格を同一視する。その人はあなたを愛した人ではない——論理的にはそうだ。しかしその人はどう感じるか？記憶のないまま愛されたいと思うか？',
        philosopher: 'デレク・パーフィット',
        worldPercent: 52,
        crueltyScore: 7,
      },
      {
        id: 'new_relationship',
        text: 'どちらでもない——新しい関係として向き合う',
        philosopherComment:
          '最も成熟した答えかもしれない。個人同一性にこだわらず、今ここにいるその人との関係に価値を置く。パーフィットはこの立場を支持するだろう。',
        philosopher: 'デレク・パーフィット',
        worldPercent: 20,
        crueltyScore: 3,
      },
    ],
  },
  {
    id: 18,
    title: 'ドアの前の殺人者',
    subtitle: '嘘をつく権利',
    description:
      '友人が殺人者に追われてあなたの家に匿われている。殺人者がドアを叩いて「その人がいるか？」と尋ねてきた。カントはいかなる嘘も許されないと言った。あなたはどうするか？',
    category: '倫理学',
    categoryEn: 'Ethics',
    choices: [
      {
        id: 'lie',
        text: '嘘をつく（友人の命を守る）',
        philosopherComment:
          'あなたはカントの命令に逆らった。カントは「嘘は無条件に悪い」と言い、たとえ殺人者に対しても真実を告げよと主張した。しかし直感的にはほぼ全ての人が嘘をつく。直感と理論のどちらが正しいか？',
        philosopher: 'イマヌエル・カント',
        worldPercent: 85,
        crueltyScore: 2,
      },
      {
        id: 'truth',
        text: '真実を言う（嘘は無条件に悪い）',
        philosopherComment:
          '純粋なカント主義者だ。友人が死んでも、あなたは道徳的には正しかった——とカントは言う。しかしその友人の血はあなたの手に付かないか？',
        philosopher: 'イマヌエル・カント',
        worldPercent: 10,
        crueltyScore: 9,
      },
      {
        id: 'third_way',
        text: '答えない・第三の方法を探す',
        philosopherComment:
          '実用主義的な第三の道だ。だが時間がない。その場の思考は間に合うか？哲学は現実の速度に追いつけるか？',
        philosopher: 'ウィリアム・ジェームズ',
        worldPercent: 5,
        crueltyScore: 4,
      },
    ],
  },
  {
    id: 19,
    title: 'シュレーディンガーの猫',
    subtitle: '観測が現実を作るか',
    description:
      '箱の中に猫がいる。量子力学によれば、箱を開けるまで猫は「生きている状態と死んでいる状態の重ね合わせ」にある。観測する前、猫は本当に「両方同時に」存在しているか？',
    category: '形而上学',
    categoryEn: 'Metaphysics',
    choices: [
      {
        id: 'definite_state',
        text: '観測前から猫は生か死のどちらかだ',
        philosopherComment:
          'アインシュタインと同じ直感を持っている——「神はサイコロを振らない」。しかしベルの不等式の実験的検証は、局所的実在論を否定した。量子力学はあなたの直感に反論する。',
        philosopher: 'アルベルト・アインシュタイン',
        worldPercent: 55,
        crueltyScore: 3,
      },
      {
        id: 'superposition',
        text: '本当に重ね合わせ状態にある',
        philosopherComment:
          'コペンハーゲン解釈を受け入れた。現実は観測によって決まる——これは哲学にとって何を意味するか？月は誰も見ていないとき存在するか？あなたが見ていないとき、この画面は存在するか？',
        philosopher: 'ニールス・ボーア',
        worldPercent: 30,
        crueltyScore: 2,
      },
      {
        id: 'meaningless',
        text: '問い自体が意味をなさない（観測前の状態は語れない）',
        philosopherComment:
          '語りえないことについては沈黙しなければならない。観測できないものについての命題は検証不可能だ——あなたはウィトゲンシュタイン的な潔さを持っている。',
        philosopher: 'ルートヴィヒ・ウィトゲンシュタイン',
        worldPercent: 15,
        crueltyScore: 1,
      },
    ],
  },
  {
    id: 20,
    title: '最後の問い：あなたは何者か',
    subtitle: 'この旅の結論として',
    description:
      'あなたは19の思考実験を経た。感情・論理・直感・価値観——その全てが試された。最後に問う：哲学とは何か？そしてこの問いを考え続けることに、意味はあるか？',
    category: '哲学一般',
    categoryEn: 'Philosophy',
    choices: [
      {
        id: 'has_meaning',
        text: '意味がある——問い続けることが人間の本質だ',
        philosopherComment:
          '無吟味の人生は生きるに値しない——ソクラテスの言葉だ。あなたはその精神を受け継いだ。答えが出なくても、問いそのものが思考を鍛え、人を深める。',
        philosopher: 'ソクラテス',
        worldPercent: 65,
        crueltyScore: 1,
      },
      {
        id: 'no_meaning',
        text: '答えが出ない問いに意味はない',
        philosopherComment:
          '実用主義の立場だ。解決不能な問いに時間を使うより、解決可能な問題に集中する——それもまた一つの賢明さだ。しかしあなたはなぜ今ここまで来たのか？',
        philosopher: 'リチャード・ローティ',
        worldPercent: 20,
        crueltyScore: 4,
      },
      {
        id: 'question_itself',
        text: '問い続けること自体が答えだ',
        philosopherComment:
          'シーシュポスは幸福だったに違いない。あなたは不条理と向き合いながら、それでも問い続ける選択をした。その姿勢こそが、おそらく哲学の最も誠実な形だ。',
        philosopher: 'アルベール・カミュ',
        worldPercent: 15,
        crueltyScore: 2,
      },
    ],
  },
];
