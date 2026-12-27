export const QUIZ_STORAGE_KEY = 'hansik_quiz_result_v1';

export const QUIZ_QUESTIONS = [
  {
    id: 'mood',
    prompt: {
      'zh-TW': '今天的你，最想用哪一種餐桌氣氛犒賞自己？',
      en: 'What dining vibe sounds best to you right now?',
      ko: '오늘 당신에게 가장 잘 어울리는 식사 분위기는?',
      ja: '今日のあなたに一番しっくりくる食事の雰囲気は？'
    },
    options: [
      {
        id: 'bbq_crowd',
        label: {
          'zh-TW': '三五好友圍坐炭火旁，邊烤邊笑鬧舉杯',
          en: 'Gathering around a roaring charcoal grill with friends',
          ko: '친구들과 숯불 앞에 둘러앉아 신나게 건배',
          ja: '仲間と炭火を囲んで賑やかに乾杯'
        },
        weights: { samgyeopsal: 4, heukdwaeji: 4, dakgalbi: 3, 'yangnyeom-chicken': 3, gamjatang: 2, makgeolli: 3 }
      },
      {
        id: 'solo_warm',
        label: {
          'zh-TW': '靜靜捧著滾燙陶鍋，一個人慢慢暖胃充電',
          en: 'A quiet, steaming solo bowl that warms you from inside',
          ko: '혼자 조용히 뜨거운 뚝배기로 속을 달래기',
          ja: '一人で静かに熱々の土鍋で心も体も温める'
        },
        weights: { 'kimchi-jjigae': 4, 'dwaeji-gukbap': 4, samgyetang: 4, bibimbap: 3, gamjatang: 2 }
      },
      {
        id: 'street_buzz',
        label: {
          'zh-TW': '逛街夜市邊走邊吃，享受熱騰騰的煙火氣',
          en: 'Browsing lively street stalls with warm handheld snacks',
          ko: '시장과 거리를 걸으며 따끈한 간식 즐기기',
          ja: '活気ある屋台や市場で熱々の食べ歩き'
        },
        weights: { tteokbokki: 4, hotteok: 4, 'yangnyeom-chicken': 3, sikhye: 2 }
      },
      {
        id: 'calm_tea',
        label: {
          'zh-TW': '坐在韓屋庭院或咖啡廳，放慢腳步享受甜香',
          en: 'Slowing down in a serene hanok teahouse or café',
          ko: '한옥 찻집이나 카페에서 여유롭게 달콤한 휴식',
          ja: '韓屋茶屋やカフェでゆったり甘いひととき'
        },
        weights: { yakgwa: 4, sikhye: 4, patbingsu: 4, naengmyeon: 2, 'ganjang-gejang': 2 }
      }
    ]
  },
  {
    id: 'spice',
    prompt: {
      'zh-TW': '說到辣度，你的味蕾屬於哪一個等級？',
      en: 'How much heat does your palate enjoy?',
      ko: '매운맛은 어느 정도까지 좋아하시나요?',
      ja: '辛さの好みはどのくらいですか？'
    },
    options: [
      {
        id: 'no_spice',
        label: {
          'zh-TW': '完全不辣，偏愛原味、清甜或温潤高湯',
          en: 'Zero spice — clean broths, natural sweetness, or pure savory',
          ko: '안 매운 순한맛! 담백하고 달콤한 풍미가 최고',
          ja: '辛さなし。優しい出汁や素材の甘みが好き'
        },
        weights: { samgyetang: 4, 'dwaeji-gukbap': 4, naengmyeon: 4, sikhye: 3, patbingsu: 3, yakgwa: 3, hotteok: 3, 'ganjang-gejang': 3, samgyeopsal: 2, heukdwaeji: 2, makgeolli: 2 }
      },
      {
        id: 'mild_spice',
        label: {
          'zh-TW': '微辣剛剛好，能提香但不要嗆喉嚨',
          en: 'Mild warmth — fragrant chili without overpowering heat',
          ko: '살짝 매콤한 정도! 향을 살려주는 가벼운 칼칼함',
          ja: 'ピリ辛くらいがちょうどいい'
        },
        weights: { bibimbap: 4, 'yangnyeom-chicken': 3, samgyeopsal: 2, heukdwaeji: 2, gamjatang: 2 }
      },
      {
        id: 'medium_bold',
        label: {
          'zh-TW': '中辣最過癮，邊吃邊冒一點汗才像韓國味',
          en: 'Medium-spicy — a lively kick with rich savory depth',
          ko: '적당히 얼큰하게! 땀이 살짝 날 때가 제맛',
          ja: '中辛でコクのある旨辛がたまらない'
        },
        weights: { dakgalbi: 4, 'yangnyeom-chicken': 3, gamjatang: 4, bibimbap: 2 }
      },
      {
        id: 'fiery',
        label: {
          'zh-TW': '越辣越醒腦，紅亮滾燙的酸辣滋味最對胃',
          en: 'Bring the fire — bold red chili and punchy tang',
          ko: '강렬하게 매운맛! 혀끝이 얼얼한 빨간 양념 선호',
          ja: 'ガツンと辛口！真っ赤な旨辛ソース派'
        },
        weights: { 'kimchi-jjigae': 4, tteokbokki: 4, dakgalbi: 3, gamjatang: 3 }
      }
    ]
  },
  {
    id: 'texture',
    prompt: {
      'zh-TW': '哪一種口感最容易讓你瞬間幸福感爆棚？',
      en: 'Which texture makes you happiest on the first bite?',
      ko: '첫입에 행복해지는 식감은 무엇인가요?',
      ja: '一口目で幸せを感じる食感はどれ？'
    },
    options: [
      {
        id: 'crispy_juicy',
        label: {
          'zh-TW': '外殼卡滋酥脆、咬下多汁的雙重層次',
          en: 'Crackling crisp outside, juicy inside',
          ko: '겉바속촉! 바삭하게 씹히며 터지는 육즙',
          ja: '外はカリッと香ばしく、中はジューシー'
        },
        weights: { 'yangnyeom-chicken': 4, samgyeopsal: 4, heukdwaeji: 3, hotteok: 3, bibimbap: 2 }
      },
      {
        id: 'chewy_elastic',
        label: {
          'zh-TW': 'Q 彈有嚼勁、越嚼越香的米糕或堅果感',
          en: 'Chewy, bouncy rice cakes or nutty bite',
          ko: '쫄깃하고 탱글탱글한 식감과 고소한 씹는 맛',
          ja: 'もちもち・ぷりぷりとした弾力ある食感'
        },
        weights: { tteokbokki: 4, yakgwa: 3, dakgalbi: 3, hotteok: 3, naengmyeon: 2 }
      },
      {
        id: 'silky_soothing',
        label: {
          'zh-TW': '綿密入口即化、溫潤滑順的湯頭或雪冰',
          en: 'Silky, melting, soothing broths or snow-fine ice',
          ko: '부드럽게 녹아내리는 국물·밥알·눈꽃 얼음',
          ja: '口当たりなめらか、ほろほろ＆ふわっと溶ける'
        },
        weights: { patbingsu: 4, samgyetang: 4, 'dwaeji-gukbap': 3, sikhye: 3, 'ganjang-gejang': 3, 'kimchi-jjigae': 2 }
      },
      {
        id: 'layered_crisp',
        label: {
          'zh-TW': '爽脆蔬菜、冰涼湯汁與鮮嫩主料交織',
          en: 'Crisp vegetables, chilled freshness, and clean contrast',
          ko: '아삭한 채소와 시원하고 깔끔한 조화',
          ja: 'シャキシャキ野菜や冷たい清涼感のバランス'
        },
        weights: { naengmyeon: 4, bibimbap: 4, makgeolli: 2, sikhye: 2 }
      }
    ]
  },
  {
    id: 'flavor_profile',
    prompt: {
      'zh-TW': '你最想追求哪一種風味主軸？',
      en: 'Which flavor direction calls to you most?',
      ko: '가장 끌리는 맛의 방향은 어느 쪽인가요?',
      ja: '今いちばん惹かれる味の方向性は？'
    },
    options: [
      {
        id: 'fermented_deep',
        label: {
          'zh-TW': '發酵酸香、熟成醬韻與濃厚大人味',
          en: 'Deep fermentation, aged tang, and complex umami',
          ko: '깊게 숙성된 발효 감칠맛과 구수한 여운',
          ja: '熟成発酵の深い酸味とコクのある旨味'
        },
        weights: { 'kimchi-jjigae': 4, 'ganjang-gejang': 4, makgeolli: 4, gamjatang: 3, heukdwaeji: 3 }
      },
      {
        id: 'smoky_savory',
        label: {
          'zh-TW': '焦香炭火、炙烤蒜香與濃郁肉脂',
          en: 'Smoky charcoal, roasted garlic, and rich meatiness',
          ko: '은은한 불향과 마늘, 진한 고기 풍미',
          ja: '香ばしい炭火の香りとニンニク・肉の旨味'
        },
        weights: { samgyeopsal: 4, heukdwaeji: 4, dakgalbi: 3, gamjatang: 2, 'dwaeji-gukbap': 2 }
      },
      {
        id: 'clean_herbal',
        label: {
          'zh-TW': '清雅淡麗、草本藥膳或天然清甜回甘',
          en: 'Refined, herbal, light, and subtly aromatic',
          ko: '맑고 깔끔하며 은은한 한방·메밀·곡물 향',
          ja: '繊細で澄んだ味わい、漢方や蕎麦の香り'
        },
        weights: { naengmyeon: 4, samgyetang: 4, bibimbap: 3, sikhye: 3, 'dwaeji-gukbap': 2 }
      },
      {
        id: 'sweet_glossy',
        label: {
          'zh-TW': '蜂蜜糖漿、堅果香氣或冰涼甜蜜幸福感',
          en: 'Honeyed glaze, toasted nuts, or sweet cooling comfort',
          ko: '꿀과 견과류, 달콤하고 고소한 행복의 맛',
          ja: '蜂蜜・黒糖・ナッツの香ばしい甘さ'
        },
        weights: { hotteok: 4, yakgwa: 4, patbingsu: 4, 'yangnyeom-chicken': 3, sikhye: 3, tteokbokki: 2 }
      }
    ]
  },
  {
    id: 'adventure',
    prompt: {
      'zh-TW': '面對沒吃過的韓國在地特色，你的態度是？',
      en: 'How adventurous are you with unfamiliar local specialties?',
      ko: '처음 보는 현지 특색 음식을 마주했을 때 나는?',
      ja: '初めての韓国ローカル名物に対するスタンスは？'
    },
    options: [
      {
        id: 'classic_safe',
        label: {
          'zh-TW': '先從大家公認零踩雷的經典美味開始',
          en: 'Start with universally loved, can’t-miss classics',
          ko: '누구나 인정하는 실패 없는 클래식부터 도전',
          ja: 'まずは外れなしの王道クラシックから楽しみたい'
        },
        weights: { bibimbap: 4, samgyeopsal: 3, 'yangnyeom-chicken': 4, patbingsu: 3, hotteok: 3, samgyetang: 2 }
      },
      {
        id: 'local_authentic',
        label: {
          'zh-TW': '我想吃在地人排隊、帶著地方風土故事的料理',
          en: 'Follow locals to regional favorites with real history',
          ko: '현지인이 줄 서는 지역 대표 노포 음식이 좋다',
          ja: '地元の人が並ぶ郷土色あふれる名物を食べたい'
        },
        weights: { 'dwaeji-gukbap': 4, dakgalbi: 3, gamjatang: 4, heukdwaeji: 3, tteokbokki: 3, 'kimchi-jjigae': 3 }
      },
      {
        id: 'bold_explorer',
        label: {
          'zh-TW': '越獨特越好！生蟹、熟成鳀魚醬或自然酒都想試',
          en: 'The bolder the better — raw crab, meljeot, or wild rice wine!',
          ko: '과감하게! 간장게장·멜젓·수제 막걸리 모두 환영',
          ja: 'マニアック大歓迎！生カニ・塩辛・生マッコリも試したい'
        },
        weights: { 'ganjang-gejang': 5, heukdwaeji: 4, naengmyeon: 4, makgeolli: 4, yakgwa: 2 }
      },
      {
        id: 'nostalgic_sweet',
        label: {
          'zh-TW': '想找平常台灣比較少見的傳統點心與古早味茶飲',
          en: 'Seek rare traditional sweets and heritage drinks',
          ko: '전통 한과나 옛날 음료 같은 특별한 디저트 탐색',
          ja: '韓国ならではの伝統菓子やドリンクを探したい'
        },
        weights: { yakgwa: 5, sikhye: 5, hotteok: 3, patbingsu: 3, makgeolli: 3 }
      }
    ]
  },
  {
    id: 'season',
    prompt: {
      'zh-TW': '想像你正走在首爾或釜山街頭，此刻的天氣是？',
      en: 'Picture yourself strolling through Korea — what’s the weather?',
      ko: '지금 여행 중인 한국의 날씨는 어떤가요?',
      ja: '今、韓国を旅しているとしたらどんな天気？'
    },
    options: [
      {
        id: 'crisp_winter',
        label: {
          'zh-TW': '冷冽冬夜，吐氣都冒白霧，需要熱量與溫度',
          en: 'Crisp winter night begging for warmth and heartiness',
          ko: '입김이 나는 겨울밤, 따끈한 온기가 절실해',
          ja: '白い息が出る冬の夜、とにかく温まりたい'
        },
        weights: { hotteok: 4, 'kimchi-jjigae': 4, 'dwaeji-gukbap': 3, gamjatang: 4, tteokbokki: 3, dakgalbi: 2 }
      },
      {
        id: 'hot_summer',
        label: {
          'zh-TW': '艷陽盛夏，想冰涼透心或是「以熱治熱」補元氣',
          en: 'Sunny summer afternoon — ice-cold relief or summer stamina',
          ko: '한여름 햇볕 아래, 시원하거나 보양되는 한 끼',
          ja: '真夏の太陽の下、冷たい甘味かスタミナ補給'
        },
        weights: { patbingsu: 5, naengmyeon: 5, sikhye: 4, samgyetang: 4 }
      },
      {
        id: 'rainy_evening',
        label: {
          'zh-TW': '細雨綿綿的傍晚，窗外滴答聲讓人想小酌聊天',
          en: 'A rainy evening made for cozy sips and conversation',
          ko: '비 오는 저녁, 빗소리를 안주 삼아 한잔하고 싶은 날',
          ja: 'しとしと雨の夕方、ゆっくり語りながら一杯'
        },
        weights: { makgeolli: 5, 'kimchi-jjigae': 3, gamjatang: 3, yakgwa: 2, 'yangnyeom-chicken': 2 }
      },
      {
        id: 'sunny_breeze',
        label: {
          'zh-TW': '微風徐徐的春秋晴日，最適合走訪景點吃好料',
          en: 'Breezy spring/autumn day perfect for sightseeing & feasting',
          ko: '선선한 봄가을 맑은 날, 여행 기분 내며 즐기기',
          ja: '心地よい春や秋の晴れの日、観光ついでに満喫'
        },
        weights: { bibimbap: 4, samgyeopsal: 3, heukdwaeji: 3, 'ganjang-gejang': 3, dakgalbi: 3, yakgwa: 3 }
      }
    ]
  }
];

export const QUIZ_PERSONAS = {
  fire: {
    title: {
      'zh-TW': '熱血煙火聚餐派',
      en: 'Charcoal & Crowd Enthusiast',
      ko: '불향 가득 모임 대장',
      ja: '炭火＆わいわい派'
    },
    desc: {
      'zh-TW': '你最享受熱騰騰、焦香四溢的餐桌能量，與朋友邊烤邊聊或大口咬下酥脆料理，就是你旅行最棒的充電方式。',
      en: 'You come alive around sizzling grills, bold glazes, and lively tables meant to be shared with great company.',
      ko: '지글지글 익는 고기와 활기찬 식탁 분위기를 사랑하는 당신! 여럿이 함께 나눌 때 가장 맛있게 즐기는 타입입니다.',
      ja: 'ジュワッと焼ける音や賑やかな食卓が大好き！仲間とシェアして食べる瞬間にいちばん幸福を感じるタイプです。'
    }
  },
  healing: {
    title: {
      'zh-TW': '溫潤湯碗治癒系',
      en: 'Comfort Broth Romantic',
      ko: '뜨끈한 국물 힐링파',
      ja: 'ほっと湯気スープ派'
    },
    desc: {
      'zh-TW': '一碗慢熬數小時、冒著熱氣的湯品最能撫慰你的靈魂。你不愛浮誇噱頭，只鍾情層次溫厚且紮實的日常美味。',
      en: 'Nothing comforts you like a carefully simmered bowl full of quiet warmth, patience, and deep homestyle nourishment.',
      ko: '오래 푹 고아 낸 따뜻한 한 그릇에서 진정한 위로를 받는 당신. 화려함보다 깊고 정성스러운 집밥 같은 맛을 좋아합니다.',
      ja: 'じっくり煮込んだ温かい一杯に何より癒されるあなた。派手さよりも、丁寧に仕上げた滋味深い日常の味を愛します。'
    }
  },
  street: {
    title: {
      'zh-TW': '元氣街頭探索者',
      en: 'Street-Food Free Spirit',
      ko: '자유로운 길거리 미식가',
      ja: '活気あふれる屋台探索派'
    },
    desc: {
      'zh-TW': '哪裡最熱鬧你就往哪裡鑽！從滾紅年糕到爆漿堅果糖餅，你擅長用味覺瞬間讀懂一座城市的街角活力。',
      en: 'You discover a city’s pulse through its markets and alleys—drawn to bold street sauces, crunch, and spontaneous bites.',
      ko: '활기찬 시장 골목에서 진짜 여행의 재미를 찾는 당신! 바삭하고 매콤달콤한 길거리 음식이 찰떡궁합입니다.',
      ja: '賑やかな市場や路地裏で街の鼓動を感じるタイプ！カリッと甘辛い屋台グルメとの相性が抜群です。'
    }
  },
  ferment: {
    title: {
      'zh-TW': '大膽風味賞味家',
      en: 'Bold Fermentation Explorer',
      ko: '과감한 숙성 미식 탐험가',
      ja: '通な発酵・熟成グルメ派'
    },
    desc: {
      'zh-TW': '你擁有開放且敏銳的味蕾，敢於挑戰生醃蟹黃、陳年泡菜、鳀魚醬或自然發酵米酒，越有故事的老味道越令你著迷。',
      en: 'Fearless and curious, you gravitate toward Korea’s most storied flavors—aged kimchi, raw soy crab, meljeot, and wild makgeolli.',
      ko: '깊은 숙성과 발효의 세계를 두려워하지 않는 진정한 미식가! 시간이 빚어낸 독창적인 풍미에 매력을 느낍니다.',
      ja: '発酵や熟成が織りなす奥深い世界を楽しめる真の食通！歴史ある通好みの味ほど好奇心を刺激されます。'
    }
  },
  tea: {
    title: {
      'zh-TW': '韓屋茶席慢活派',
      en: 'Hanok Teahouse Aesthetic',
      ko: '한옥 찻집 감성 슬로우파',
      ja: '韓屋茶屋・甘味スロー派'
    },
    desc: {
      'zh-TW': '你懂得放慢旅行節奏，在一杯冰鎮甜米露、精緻蜂蜜藥菓或雪白紅豆刨冰之中，細品韓國生活裡的溫柔儀式感。',
      en: 'You savor travel’s softer moments—quiet courtyards, honeyed heritage pastries, cool rice punch, and feather-light shaved ice.',
      ko: '여행의 속도를 잠시 늦추고 전통 한과와 차 한 잔의 여유를 사랑하는 당신. 섬세하고 달콤한 감성의 소유자입니다.',
      ja: '旅のペースを少し緩め、伝統菓子や冷たい茶飲で季節の余韻を味わう繊細な感性の持ち主です。'
    }
  },
  balance: {
    title: {
      'zh-TW': '典雅五行鑑賞家',
      en: 'Balanced Classic Connoisseur',
      ko: '조화로운 오방색 미식가',
      ja: '王道バランス鑑賞派'
    },
    desc: {
      'zh-TW': '你重視色香味與清爽平衡，既欣賞細膩高雅的蕎麥冷湯，也著迷於色彩繽紛、酸甜鹹辣恰到好處的經典韓食。',
      en: 'You love harmony on the plate—bright colors, crisp textures, clean broths, and timeless classics executed with precision.',
      ko: '색감과 식감, 간의 완벽한 균형을 중요시하는 당신! 담백하면서도 풍성한 정통 한식과 가장 잘 어울립니다.',
      ja: '彩りと食感、味の調和を大切にするあなた。澄んだ旨味や完成された王道の韓食スタイルがぴったりです。'
    }
  }
};

const DISH_PERSONA_MAP = {
  samgyeopsal: 'fire',
  heukdwaeji: 'fire',
  dakgalbi: 'fire',
  'kimchi-jjigae': 'healing',
  'dwaeji-gukbap': 'healing',
  samgyetang: 'healing',
  gamjatang: 'healing',
  tteokbokki: 'street',
  hotteok: 'street',
  'yangnyeom-chicken': 'street',
  'ganjang-gejang': 'ferment',
  makgeolli: 'ferment',
  yakgwa: 'tea',
  sikhye: 'tea',
  patbingsu: 'tea',
  bibimbap: 'balance',
  naengmyeon: 'balance'
};

export function computeQuizResults(answers, dishes) {
  const scores = {};
  dishes.forEach((d) => {
    scores[d.id] = 0;
  });

  const maxPossiblePerQuestion = 4;
  let totalMax = QUIZ_QUESTIONS.length * maxPossiblePerQuestion;

  QUIZ_QUESTIONS.forEach((q) => {
    const selectedId = answers[q.id];
    const option = q.options.find((opt) => opt.id === selectedId);
    if (!option) return;
    Object.entries(option.weights).forEach(([dishId, weight]) => {
      if (dishId in scores) {
        scores[dishId] += weight;
      }
    });
  });

  const ranked = dishes
    .map((dish) => ({
      dish,
      rawScore: scores[dish.id] || 0,
      matchPct: Math.min(99, Math.max(62, Math.round(58 + ((scores[dish.id] || 0) / totalMax) * 41)))
    }))
    .sort((a, b) => b.rawScore - a.rawScore);

  const topDish = ranked[0]?.dish;
  const personaKey = (topDish && DISH_PERSONA_MAP[topDish.id]) || 'balance';
  const persona = QUIZ_PERSONAS[personaKey];

  return {
    personaKey,
    persona,
    top3: ranked.slice(0, 3)
  };
}

export function loadSavedQuizResult() {
  try {
    const raw = window.localStorage.getItem(QUIZ_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !parsed.answers) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveQuizResult(answers) {
  try {
    window.localStorage.setItem(
      QUIZ_STORAGE_KEY,
      JSON.stringify({ answers, updatedAt: new Date().toISOString() })
    );
  } catch {
    // Ignore storage errors
  }
}

export function clearSavedQuizResult() {
  try {
    window.localStorage.removeItem(QUIZ_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
