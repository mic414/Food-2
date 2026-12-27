import { DISH_DETAILS_PART2 } from './dish_details_part2.js';

const DISH_DETAILS_PART1 = {
  bibimbap: {
    names: { 'zh-TW': '全州石鍋拌飯', en: 'Jeonju Dolsot Bibimbap', ko: '전주 돌솥비빔밥', ja: '全州石焼ビビンバ' },
    explanations: {
      'zh-TW': '全州石鍋拌飯以高溫長水角閃石鍋承載牛骨高湯炊飯，依「五行五色」擺放菠菜、蕨菜、豆芽、香菇、紅蘿蔔與生蛋黃，再拌入淳昌辣椒醬與香油。鍋底凝結出金黃焦脆的鍋巴，是視覺、溫度與發酵鮮味的完美交響。',
      en: 'Jeonju dolsot bibimbap pairs steamed rice cooked in rich beef-bone broth inside a scorching granite stone bowl with five-color seasonal namul vegetables, egg yolk, sesame oil, and Sunchang gochujang. Mixing quickly creates savory crusted nurungji rice at the bottom.',
      ko: '전주 돌솥비빔밥은 사골 육수로 지은 고슬고슬한 밥을 뜨겁게 달군 장수 곱돌솥에 담고, 오방색 나물과 달걀노른자, 순창 고추장, 참기름을 올려 비벼 먹는 대표 한식입니다. 바닥에 눌어붙는 고소한 누룽지가 별미입니다.',
      ja: '全州石焼ビビンバは、牛骨スープで炊いたご飯を熱々の石鍋に盛り、五色のナムル・卵黄・淳昌コチュジャン・ごま油を混ぜて食べる名物料理です。鍋底のおこげ（ヌルンジ）の香ばしさが醍醐味です。'
    },
    originStory: {
      'zh-TW': '拌飯（비빔밥）在朝鮮古籍《是議全書》中被稱為「骨董飯」，原為年終歲末或祭祀後，將剩餘的各式祭品小菜與溫飯同拌而食的惜物智慧。全州因坐擁湖南平原沃土、黃豆芽清甜且鄰近辣椒醬名產地淳昌，逐漸發展出講究牛骨高湯炊飯與五行擺盤的華麗版拌飯，1960年代起更以石鍋保溫方式風靡全韓。',
      en: 'Recorded as "goldongban" in the 19th-century cookbook Siuijeonseo, bibimbap began as a frugal custom of tossing leftover ancestral-rite dishes with rice. Jeonju’s fertile plains, prized bean sprouts, and nearby Sunchang gochujang elevated it into a royal-grade five-color dish, popularized in sizzling stone pots during the 1960s.',
      ko: '비빔밥은 조선시대 조리서 《시의전서》에 ‘골동반’으로 기록되어 있으며, 제사나 명절 뒤 남은 나물과 밥을 한데 섞어 먹던 지혜에서 비롯되었습니다. 호남평야의 좋은 쌀과 맑은 물로 기른 콩나물, 순창 고추장이 어우러지며 전주의 대표 향토음식으로 자리 잡았습니다.',
      ja: '朝鮮時代の古書『是議全書』に「骨董飯」として記され、祭祀の後に残ったナムルとご飯を混ぜて食べた知恵がルーツとされます。穀倉地帯・全州の上質な米や豆もやし、淳昌のコチュジャンが結びつき、1960年代に石焼スタイルが広まりました。'
    },
    cookingMethod: {
      time: { 'zh-TW': '40 分鐘', en: '40 min', ko: '40분', ja: '40分' },
      difficulty: { 'zh-TW': '中等', en: 'Medium', ko: '보통', ja: '普通' },
      technique: { 'zh-TW': '牛骨湯炊飯＋石鍋高溫焦化', en: 'Broth-cooked rice & stone-pot crisping', ko: '사골 육수 밥짓기 + 돌솥 눌림', ja: '牛骨炊飯＋石鍋おこげ焼き' },
      steps: [
        {
          'zh-TW': '以牛骨高湯代替清水浸泡並炊煮白米，讓米粒分明且帶有淡雅油脂香。',
          en: 'Cook rinsed short-grain rice in beef-bone broth instead of plain water for subtle savory gloss.',
          ko: '불린 쌀에 물 대신 사골 육수를 부어 고슬고슬하게 밥을 짓습니다.',
          ja: '洗った米を水の代わりに牛骨スープで炊き、粒立ちとコクを出します。'
        },
        {
          'zh-TW': '將菠菜、蕨菜、黃豆芽、紅蘿蔔與香菇分別川燙或快炒，各自以鹽、蒜末與麻油調味。',
          en: 'Blanch or sauté spinach, bracken fern, bean sprouts, carrots, and shiitake separately, seasoning each with garlic, salt, and sesame oil.',
          ko: '시금치, 고사리, 콩나물, 당근, 표고버섯을 각각 데치거나 볶아 소금·다진 마늘·참기름으로 무칩니다.',
          ja: 'ほうれん草、ぜんまい、豆もやし、人参、椎茸を別々に調理し、塩・にんにく・ごま油で和えます。'
        },
        {
          'zh-TW': '石鍋內壁均勻刷上厚厚一層香油，放入熱飯並以小火加熱約 3 分鐘直到傳出滋滋聲。',
          en: 'Brush the inside of a granite dolsot generously with sesame oil, add hot rice, and heat until sizzling.',
          ko: '달군 돌솥 안쪽에 참기름을 넉넉히 바른 뒤 밥을 담고 약불에서 지글거릴 때까지 데웁니다.',
          ja: '石鍋の内側にごま油をたっぷり塗り、温かいご飯を詰めて音がするまで加熱します。'
        },
        {
          'zh-TW': '依色系環狀擺放蔬菜與牛肉，中央放上生蛋黃與辣椒醬即可上桌趁熱拌勻。',
          en: 'Arrange the vegetables and beef in balanced color wedges, top with raw egg yolk and gochujang, and mix tableside.',
          ko: '나물과 고기를 색감 있게 돌려 담고 중앙에 노른자와 고추장을 올려 뜨거울 때 비벼 먹습니다.',
          ja: '具材を彩りよく円形に並べ、中央に卵黄とコチュジャンを乗せて熱々のうちに混ぜます。'
        }
      ]
    },
    audience: {
      suitableFor: [
        { 'zh-TW': '初次造訪韓國、想一次體驗多種韓式小菜與均衡蔬菜的旅客', en: 'First-time visitors wanting a balanced mix of vegetables, rice, and gentle spice', ko: '한식을 처음 접하며 다양한 나물과 밥을 균형 있게 맛보고 싶은 분', ja: '韓国料理初心者で野菜とご飯をバランスよく楽しみたい方' },
        { 'zh-TW': '偏好溫潤口感、希望自由調整辣醬用量的飲食者', en: 'Diners who like controlling heat by adding gochujang gradually', ko: '고추장 양을 조절해 맵기를 직접 맞추고 싶은 분', ja: 'コチュジャンの量で辛さを自分で調整したい方' },
        { 'zh-TW': '可去牛肉改素食版的彈性飲食族群（需先詢問高湯是否含牛骨）', en: 'Adaptable for vegetarians when requesting mushroom/vegetable rice without beef', ko: '고기 대신 채소·두부 위주로 조절을 원하는 분(육수 여부 확인 권장)', ja: '牛肉抜き・野菜中心に調整したい方（出汁の事前確認推奨）' }
      ],
      challenges: [
        { 'zh-TW': '歐美與部分亞洲旅客可能對「生蛋黃」或傳統「生牛肉（육회）」有食安顧慮，點餐時可請店家改煎熟蛋或熟牛肉。', en: 'Western diners cautious about raw egg yolk or raw beef (yukhoe) can request a cooked fried egg and sautéed beef.', ko: '서구권 여행객은 날달걀 노른자나 육회를 부담스러워할 수 있어 완숙 달걀이나 익힌 소고기로 요청하면 좋습니다.', ja: '生卵黄や生牛肉（ユッケ）が苦手な方は、目玉焼きや火を通した牛肉への変更が安心です。' },
        { 'zh-TW': '清真或嚴格素食者須留意：正統全州拌飯常以牛骨高湯炊飯，非純素基底。', en: 'Strict vegetarians/vegans and halal diners should note that traditional Jeonju rice is cooked in beef broth.', ko: '채식주의자나 할랄 식단 방문객은 밥을 사골 육수로 짓는지 사전에 확인해야 합니다.', ja: '厳格なベジタリアンやハラールの方は、牛骨出汁で炊いているか事前確認が必要です。' },
        { 'zh-TW': '石鍋溫度極高，剛上桌切勿徒手觸碰鍋緣，且日本旅客若習慣一口飯一口菜，將所有配料拌成紅醬糊狀可能需要適應。', en: 'The granite bowl stays dangerously hot; diners used to keeping side dishes separate may need to embrace the fully mixed style.', ko: '돌솥이 매우 뜨거우며, 반찬을 따로 먹는 문화권에서는 모든 재료를 한데 비비는 식감이 낯설 수 있습니다.', ja: '石鍋が非常に熱いため火傷に注意。おかずとご飯を分けて食べる習慣の方には全部混ぜる食べ方が新鮮です。' }
      ]
    },
    restaurant: {
      name: '古宮 全州總店（Gogung）',
      localName: '고궁 전주본점',
      city: '全州 Jeonju',
      address: '33 Songcheonjungang-ro, Deokjin-gu, Jeonju-si, Jeollabuk-do',
      addressKo: '전북특별자치도 전주시 덕진구 송천중앙로 33',
      hours: '11:00 – 21:00（最後點餐 20:30）',
      tip: '招牌為銅碗傳統全州拌飯與石鍋拌飯，也可搭配全州知名韓方茶飲「莫酒（모주）」。備有停車空間與團體座席。',
      mapQuery: '고궁 전주본점 33 Songcheonjungang-ro Jeonju'
    },
    video: {
      videoId: 'z94YfXiA6Dw',
      title: 'Bibimbap (비빔밥) & Dolsot-bibimbap (돌솥비빔밥)',
      channel: 'Maangchi',
      url: 'https://www.youtube.com/watch?v=z94YfXiA6Dw',
      sourceNote: '知名韓裔料理創作者 Maangchi 官方 YouTube 頻道教學'
    }
  },

  samgyeopsal: {
    names: { 'zh-TW': '炭烤厚切五花肉', en: 'Charcoal-Grilled Pork Belly', ko: '숯불 삼겹살', ja: '炭火サムギョプサル' },
    explanations: {
      'zh-TW': '厚切帶皮三層豬五花在白炭火或鑄鐵盤上逼出琥珀油脂，剪成適口大小後，以紫蘇葉或生菜包裹烤蒜頭、泡菜、大蔥與包飯醬一口吃下。焦香脆皮與草本清香形成韓國聚餐文化的經典味覺。',
      en: 'Thick slabs of three-layer pork belly are grilled tableside over hardwood charcoal or cast iron until crisp and golden, then wrapped in lettuce or perilla leaf with roasted garlic, ssamjang paste, and grilled kimchi for a single exuberant bite (ssam).',
      ko: '두툼한 삼겹살을 숯불이나 무쇠 불판에 노릇하게 구워 마늘, 김치, 파절이, 쌈장과 함께 상추나 깻잎에 싸 먹는 한국의 대표 외식 문화입니다. 기름진 고소함과 쌈 채소의 상쾌함이 어우러집니다.',
      ja: '厚切りの豚バラ肉を炭火や鉄板で香ばしく焼き、焼いたニンニク・キムチ・サムジャンとともにサンチュやエゴマの葉に包んで一口で食べる韓国焼肉の定番です。'
    },
    originStory: {
      'zh-TW': '1960年代後韓國養豬業興起，由於外銷日本市場偏好油脂較少的里肌部位，富含油花的五花肉便大量留在國內，成為工人與學生負擔得起的平民美食。1970年代開城與首爾一帶開始流行在厚鐵盤或炭網現烤，並演化出「會餐（회식）必吃燒酒配五花」的國民社交儀式。',
      en: 'During the 1960s–70s, leaner pork cuts were often exported to Japan, leaving fattier pork belly abundant and affordable at home in Korea. Served on sizzling table grills with affordable soju, samgyeopsal became the cornerstone of Korean after-work gatherings (hoesik).',
      ko: '1960~70년대 돼지고기 수출 과정에서 살코기 위주의 부위가 해외로 나가면서, 국내에 남은 삼겹살이 서민들이 부담 없이 즐기는 고기로 확산되었습니다. 이후 숯불과 불판 구이가 발달하며 한국 직장 회식의 상징이 되었습니다.',
      ja: '1960〜70年代の輸出事情により赤身肉が海外へ渡る中、脂身の多い豚バラ肉が韓国内で手軽な庶民の味として普及しました。仕事帰りの会食（フェシク）文化とともに国民食へと定着しました。'
    },
    cookingMethod: {
      time: { 'zh-TW': '25 分鐘', en: '25 min', ko: '25분', ja: '25分' },
      difficulty: { 'zh-TW': '簡單', en: 'Easy', ko: '쉬움', ja: '簡単' },
      technique: { 'zh-TW': '白炭直火梅納焦化＋桌邊現烤', en: 'Direct charcoal searing & tableside grilling', ko: '숯불 직화 굽기 + 쌈 조리', ja: '炭火直焼き＋サム（包み食べ）' },
      steps: [
        {
          'zh-TW': '選用 1.5–2 公分厚切五花肉，烤前於肉表輕劃細刀或直接上高溫預熱烤盤，鎖住肉汁。',
          en: 'Use 1.5–2 cm thick pork belly slices and lay them onto a fully preheated charcoal grate or cast-iron pan.',
          ko: '1.5~2cm 두께의 삼겹살을 충분히 달군 숯불 석쇠나 불판에 올립니다.',
          ja: '1.5〜2cmの厚切り豚バラを十分に熱した網や鉄板に乗せます。'
        },
        {
          'zh-TW': '待單面呈金黃微焦後翻面，以料理剪刀剪成約 3 公分寬度，讓脂肪側面也能煎脆。',
          en: 'Sear until golden brown, flip once, then snip into bite-sized strips with kitchen shears to crisp the sides.',
          ko: '겉면이 노릇해지면 뒤집고 가위로 한입 크기로 잘라 옆면까지 바삭하게 익힙니다.',
          ja: '表面がこんがり焼けたら裏返し、キッチンバサミで一口大に切って断面も香ばしく焼きます。'
        },
        {
          'zh-TW': '利用烤出的豬油在盤邊一併煎烤蒜頭、杏鮑菇與熟成白菜泡菜。',
          en: 'Roast garlic cloves, king oyster mushrooms, and aged kimchi in the rendered pork fat along the edge.',
          ko: '흘러나온 돼지기름에 통마늘, 새송이버섯, 묵은지를 함께 구워 풍미를 더합니다.',
          ja: '出た豚の脂で丸ごとニンニク、エリンギ、熟成キムチを一緒に焼きます。'
        },
        {
          'zh-TW': '取生菜與紫蘇葉疊放烤肉、蘸麻油鹽或包飯醬，捲起一口完整送入口中。',
          en: 'Place seared pork, garlic, kimchi, and ssamjang on perilla or lettuce leaves, fold neatly, and eat in one bite.',
          ko: '상추와 깻잎 위에 고기, 구운 마늘, 김치, 쌈장을 올려 한입에 싸 먹습니다.',
          ja: 'サンチュとエゴマの葉に肉・焼いたニンニク・キムチ・サムジャンを乗せ、一口で頬張ります。'
        }
      ]
    },
    audience: {
      suitableFor: [
        { 'zh-TW': '熱愛直火燒烤、多人旅遊聚餐與社交用餐氛圍的旅客', en: 'Groups of friends and BBQ lovers who enjoy interactive tableside dining', ko: '여럿이 둘러앉아 활기차게 고기를 구워 먹는 분위기를 좋아하는 분', ja: '友人や家族とテーブルで焼きながら賑やかに楽しみたい方' },
        { 'zh-TW': '不吃辣的旅客（原味五花肉完全不辣，僅蘸醬與泡菜微辣）', en: 'Spice-averse diners—unmarinated pork belly with sesame oil and sea salt is completely mild', ko: '매운 음식을 못 먹는 분도 기름소금만으로 충분히 즐길 수 있습니다', ja: '辛いものが苦手な方（塩とごま油だけで十分美味しく食べられます）' },
        { 'zh-TW': '肉食愛好者及喜歡清酒、啤酒或燒酒搭配的人', en: 'Pork enthusiasts looking to pair smoky BBQ with chilled lager or soju', ko: '든든한 육류 요리와 소주·맥주 궁합을 찾는 분', ja: 'しっかりとした肉料理とお酒（ビール・焼酎）を合わせたい方' }
      ],
      challenges: [
        { 'zh-TW': '嚴格清真（Halal）、猶太潔食（Kosher）與不吃豬肉者無法食用；多數韓國烤肉店亦有「低消兩份肉」規定，獨旅者較難點餐。', en: 'Not suitable for halal/kosher/no-pork diets; also most BBQ restaurants require a 2-portion minimum, making solo dining tricky.', ko: '할랄·코셔 등 돼지고기를 제한하는 식단에는 맞지 않으며, 대부분 2인분 이상 주문이 기본이라 혼밥이 어려울 수 있습니다.', ja: '豚肉NGの食事制限（ハラール等）の方は不可。また2人前からの注文制が多く、一人旅では入りにくい店もあります。' },
        { 'zh-TW': '「紫蘇葉（깻잎）」帶有強烈且獨特的草本香氣，部分歐美與台灣旅客初嚐時會覺得像薄荷或藥草而不太習慣。', en: 'Perilla leaves (kkaennip) have a bold, minty-anise aroma that surprises many first-time Western visitors.', ko: '깻잎 특유의 강한 허브 향은 외국인 방문객에게 처음에는 낯설게 느껴질 수 있습니다.', ja: 'エゴマの葉特有の強いハーブ香は、苦手な方もいるのでサンチュだけで試すのがおすすめです。' },
        { 'zh-TW': '烤肉店油煙氣味較重且店員用剪刀剪肉的節奏極快，建議將外套收入店家提供的座椅儲物桶或塑膠袋中。', en: 'Smoky dining rooms leave food aroma on clothes; stash jackets in the hollow seat-drum storage provided at most Korean BBQ spots.', ko: '고기 냄새가 옷에 배기 쉬우므로 의자 밑 수납공간이나 비닐봉투에 외투를 보관하세요.', ja: '煙で服に匂いがつきやすいため、椅子の中や提供される袋に上着を入れておきましょう。' }
      ]
    },
    restaurant: {
      name: '金豬食堂（Geumdwaeji Sikdang）',
      localName: '금돼지식당',
      city: '首爾 Seoul',
      address: '149 Dasan-ro, Jung-gu, Seoul',
      addressKo: '서울특별시 중구 다산로 149',
      hours: '11:30 – 23:00（最後點餐約 22:20，全年無休）',
      tip: '連續多年入選米其林必比登推介，以帶骨五花肉（본삼겹）聞名且全程專人代烤；尖峰時段排隊較久，建議提前透過 CatchTable 候位。',
      mapQuery: '금돼지식당 149 Dasan-ro Jung-gu Seoul'
    },
    video: {
      videoId: '23tRGHUX3qM',
      title: 'Grilled Pork Belly (Samgyeopsal-gui: 삼겹살구이)',
      channel: 'Maangchi',
      url: 'https://www.youtube.com/watch?v=23tRGHUX3qM',
      sourceNote: '知名韓裔料理創作者 Maangchi 官方 YouTube 頻道教學'
    }
  },

  'kimchi-jjigae': {
    names: { 'zh-TW': '老泡菜豬肉鍋', en: 'Aged Kimchi & Pork Stew', ko: '묵은지 김치찌개', ja: '熟成キムチチゲ' },
    explanations: {
      'zh-TW': '靈魂在於發酵半年以上的酸香「陳年老泡菜（묵은지）」，先以帶肥豬五花煸炒出深邃焦香，再注入鯷魚昆布高湯與泡菜原汁滾煮至濃紅微酸，最後鋪上厚切板豆腐與大蔥。滾燙陶鍋讓人一口接一口配飯。',
      en: 'Built around deeply fermented aged kimchi (mugeunji), this crimson stew starts by sizzling fatty pork belly with kimchi before simmering in anchovy-kelp broth with silky tofu and scallions. Served bubbling in an earthenware ttukbaegi, it is Korea’s quintessential comfort meal.',
      ko: '잘 익은 묵은지를 돼지고기 비계와 함께 충분히 볶아 깊은 감칠맛을 낸 뒤, 멸치 육수와 김치 국물, 두부, 대파를 넣고 뚝배기에 보글보글 끓여낸 한국의 대표 집밥 찌개입니다.',
      ja: '半年以上発酵させた酸味豊かな熟成キムチを豚バラ肉と炒め、煮干し出汁とキムチ汁、豆腐、長ネギを加えて土鍋（トゥッペギ）で煮込む、韓国の家庭料理を代表する鍋です。'
    },
    originStory: {
      'zh-TW': '在朝鮮時期辣椒尚未大量普及前，人們便已習慣將醃漬鹹菜煮湯佐飯；17世紀辣椒傳入後，紅亮辛酸的泡菜成為冬末春初餐桌主角。每逢泡菜酸度過高、不再適合直接涼吃時，主婦便會加入豬肉與豆腐慢燉成鍋，化酸為鮮的日常智慧從此成為韓國人的「靈魂食物（Soul Food）」。',
      en: 'Historically, when stored winter kimchi grew too sour to eat raw by late spring, Korean households simmered it with pork scraps and tofu to transform sharp acidity into rich umami. After chili peppers arrived in the 17th century, kimchi jjigae became the nation’s everyday comfort stew.',
      ko: '겨울 동안 김장독에서 시어버린 김치를 그냥 먹기 어려울 때, 돼지고기와 두부를 넣어 끓여 먹으며 신맛을 감칠맛으로 바꾼 지혜에서 시작되었습니다. 오늘날 남녀노소 가장 사랑하는 소울푸드로 꼽힙니다.',
      ja: '冬に漬けたキムチが春先にかけて酸っぱくなった際、豚肉や豆腐と煮込んで酸味を旨味へと変えた家庭の知恵から生まれました。今では韓国人のソウルフードとして親しまれています。'
    },
    cookingMethod: {
      time: { 'zh-TW': '30 分鐘', en: '30 min', ko: '30분', ja: '30分' },
      difficulty: { 'zh-TW': '簡單', en: 'Easy', ko: '쉬움', ja: '簡単' },
      technique: { 'zh-TW': '豬油煸炒發酵泡菜＋陶鍋慢燉', en: 'Rendering pork fat + braising fermented kimchi', ko: '김치 볶기 + 뚝배기 끓이기', ja: 'キムチ炒め＋土鍋煮込み' },
      steps: [
        {
          'zh-TW': '先將豬五花肉塊放入乾鍋逼出豬油，再下切段的熟成老泡菜中火翻炒約 5 分鐘至略透明。',
          en: 'Stir-fry pork belly until lightly browned, then add chopped sour aged kimchi and sauté until aromatic and translucent.',
          ko: '냄비에 돼지고기를 볶아 기름을 낸 뒤 잘라 둔 묵은지를 넣어 약 5분간 달달 볶습니다.',
          ja: '豚バラ肉を炒めて脂を出し、熟成キムチを加えてしんなりするまで約5分炒めます。'
        },
        {
          'zh-TW': '加入粗辣椒粉、蒜末與少許湯醬油提香，再倒入泡菜汁與鯷魚昆布高湯淹過食材。',
          en: 'Stir in gochugaru, minced garlic, and soup soy sauce, then pour in kimchi brine and anchovy-kelp stock.',
          ko: '고춧가루, 다진 마늘, 국간장을 넣고 김치 국물과 멸치 다시마 육수를 붓습니다.',
          ja: '粉唐辛子・おろしニンニク・薄口醤油を加え、キムチ汁と煮干し出汁を注ぎます。'
        },
        {
          'zh-TW': '大火煮滾後轉中小火燉煮 15–20 分鐘，讓豬肉油脂與泡菜酸度完全乳化融合。',
          en: 'Boil then simmer 15–20 minutes so the pork fat and fermented acidity meld into a velvety broth.',
          ko: '센 불로 끓인 뒤 중약불로 줄여 15~20분간 푹 끓여 맛이 어우러지게 합니다.',
          ja: '沸騰したら中弱火で15〜20分煮込み、豚の脂とキムチの酸味をなじませます。'
        },
        {
          'zh-TW': '起鍋前加入厚切板豆腐與斜切青蔥煮 3 分鐘，端上滾燙陶鍋即可拌飯享用。',
          en: 'Add sliced firm tofu and diagonal scallion slices for the final 3 minutes and serve bubbling hot.',
          ko: '두부와 어슷 썬 대파를 넣고 3분 더 끓여 뜨거울 때 밥과 함께 냅니다.',
          ja: '最後に豆腐と長ネギを加えて3分ほど煮込み、熱々のままご飯といただきます。'
        }
      ]
    },
    audience: {
      suitableFor: [
        { 'zh-TW': '喜歡酸辣開胃湯品、冬天或雨天想吃熱騰騰鍋物的旅客', en: 'Lovers of tangy, spicy, deeply savory soups—especially comforting in cold weather', ko: '얼큰하고 개운한 국물 요리를 좋아하는 분, 추운 날 든든한 한 끼를 찾는 분', ja: '酸味と辛味の効いた熱々スープが好きな方、寒い日の食事を探している方' },
        { 'zh-TW': '獨旅友善（一人一份黑陶鍋套餐非常普遍）', en: 'Solo travelers—most diners serve affordable single-pot sets with rice and banchan', ko: '1인 뚝배기 식사가 흔해 혼밥 여행객에게 매우 편리합니다', ja: '一人用トゥッペギ定食が一般的なため、一人旅にも最適' },
        { 'zh-TW': '想體驗道地首爾上班族日常午餐風景的人', en: 'Culture seekers curious about everyday Seoul office-worker lunches', ko: '서울 직장인의 일상적인 점심 식문화를 경험하고 싶은 분', ja: 'ソウルの会社員たちの日常ランチを体験したい方' }
      ],
      challenges: [
        { 'zh-TW': '發酵陳年泡菜帶有強烈蒜味、蝦醬魚露鮮味與酸度，不習慣發酵氣味的歐美或日本旅客可能會覺得偏酸、氣味濃厚。', en: 'Aged kimchi brings pungent garlic, fermented fish sauce/shrimp paste, and sharp sourness that can surprise unaccustomed palates.', ko: '오래 익힌 묵은지의 강한 신맛과 젓갈·마늘 향이 발효음식에 익숙지 않은 외국인에게 다소 강할 수 있습니다.', ja: '熟成キムチの強い酸味・ニンニク・アミの塩辛の香りは、発酵食品に不慣れな方には強烈に感じられることがあります。' },
        { 'zh-TW': '辣度普遍落在中辣以上（3–4/5），且鍋內幾乎必含魚露／蝦醬與豬肉，對素食、海鮮過敏或清真旅客較不友善。', en: 'Typically moderately to quite spicy (3–4/5), and almost always contains pork plus fish sauce/salted shrimp (jeotgal).', ko: '매운맛이 강한 편이며 돼지고기와 젓갈이 기본으로 들어가 채식·해산물 알레르기·할랄 식단에는 주의가 필요합니다.', ja: '辛口寄りで豚肉や魚醤・アミの塩辛が入るため、辛さが苦手な方やベジタリアン・甲殻類アレルギーの方は要注意。' },
        { 'zh-TW': '陶鍋滾燙保溫極久，切忌直接連鍋喝湯，須先舀至碗中吹涼。', en: 'Earthenware bowls stay boiling hot long after serving; ladle spoonfuls over rice rather than sipping straight from the pot.', ko: '뚝배기가 오래 뜨겁기 때문에 바로 마시면 데일 수 있어 밥과 함께 식혀 먹어야 합니다.', ja: '土鍋は最後まで沸騰レベルに熱いため、ご飯にかけたり冷ましながら食べましょう。' }
      ]
    },
    restaurant: {
      name: '光化門家（Gwanghwamun Jip）',
      localName: '광화문집',
      city: '首爾 Seoul',
      address: '12 Saemunan-ro 5-gil, Jongno-gu, Seoul',
      addressKo: '서울특별시 종로구 새문안로5길 12',
      hours: '09:00 – 22:00（實際公休日請以現場公告為準）',
      tip: '隠身光化門巷弄數十年的經典老店，只憑一鍋醇厚泡菜鍋與韓式蛋捲（계란말이）擄獲上班族與旅人。午餐尖峰建議避開 12:00–13:00。',
      mapQuery: '광화문집 12 Saemunan-ro 5-gil Jongno-gu Seoul'
    },
    video: {
      videoId: 'rJgb92JWMCE',
      title: 'Kimchi Stew (Kimchi-jjigae: 김치찌개)',
      channel: 'Maangchi',
      url: 'https://www.youtube.com/watch?v=rJgb92JWMCE',
      sourceNote: '知名韓裔料理創作者 Maangchi 官方 YouTube 頻道教學'
    }
  },

  tteokbokki: {
    names: { 'zh-TW': '街頭辣炒年糕', en: 'Street-Style Tteokbokki', ko: '길거리 떡볶이', ja: '屋台トッポッキ' },
    explanations: {
      'zh-TW': 'Q 彈條狀白米年糕與折疊釜山魚板在鯷魚昆布高湯裡慢火煨煮，融合韓國辣椒醬、粗辣椒粉與麥芽糖稀，醬汁紅亮濃稠、甜辣涮嘴。在韓國布帳馬車常與炸紫菜捲、血腸與熱魚板清湯一同享用。',
      en: 'Chewy cylindrical rice cakes (garaetteok) and folded fish cakes simmered in anchovy-kelp broth with gochujang, chili flakes, and glossy corn syrup until thick, fiery, and subtly sweet. Best eaten beside street-stall fried snacks and warm fish-cake broth.',
      ko: '쫄깃한 가래떡과 어묵을 멸치 육수에 넣고 고추장, 고춧가루, 물엿으로 매콤달콤하게 졸여낸 대표 길거리 분식입니다. 튀김·순대와 곁들이고 따뜻한 어묵 국물을 마시는 것이 정석입니다.',
      ja: 'もちもちの棒状トック（餅）とオムク（練り物）を煮干し出汁にコチュジャン・粉唐辛子・水あめで甘辛く煮詰めた屋台の定番おやつ。揚げ物や温かい練り物スープと一緒に楽しみます。'
    },
    originStory: {
      'zh-TW': '朝鮮宮廷原本流傳的是以醬油、牛肉與松子拌炒的「宮中炒年糕（궁중 떡볶이）」，屬於不辣的宴席佳餚。1953年韓戰後，首爾新堂洞的馬福林老奶奶在一次宴會上意外將年糕掉進炸醬與辣椒醬中，靈機一動研發出紅醬辣炒年糕，從此風靡學生與街頭攤販，成為韓國國民小吃。',
      en: 'Tteokbokki originated as a mild soy-sauce royal court dish (gungjung tteokbokki). In 1953 after the Korean War, Grandmother Ma Bok-rim in Seoul’s Sindang-dong accidentally dropped rice cakes into chili sauce and invented the sweet-spicy red street version beloved today.',
      ko: '원래는 조선 궁중에서 간장으로 볶아 먹던 ‘궁중 떡볶이’가 시초입니다. 1953년 서울 신당동 마복림 할머니가 떡을 고추장·춘장에 버무려 내놓은 뒤 저렴하고 든든한 학생·서민 간식으로 전국에 퍼졌습니다.',
      ja: '元々は朝鮮王朝の醤油味「宮中トッポッキ」が始まりです。1953年、ソウル新堂洞のハルモニ（おばあさん）がコチュジャンと合わせた赤いスタイルを生み出し、庶民や学生の国民的屋台食になりました。'
    },
    cookingMethod: {
      time: { 'zh-TW': '20 分鐘', en: '20 min', ko: '20분', ja: '20分' },
      difficulty: { 'zh-TW': '簡單', en: 'Easy', ko: '쉬움', ja: '簡単' },
      technique: { 'zh-TW': '高湯燉煮收汁掛醬', en: 'Simmering & glossy glaze reduction', ko: '육수 조림 양념 배이기', ja: '出汁煮込み・照り絡め' },
      steps: [
        {
          'zh-TW': '以乾燥鯷魚與昆布熬煮約 10 分鐘取出高湯，將冷藏條狀年糕泡溫水備用。',
          en: 'Simmer dried anchovies and kelp for 10 minutes to make broth, while soaking rice cakes briefly in warm water.',
          ko: '멸치와 다시마로 육수를 우리고, 가래떡은 찬물이나 미지근한 물에 살짝 불립니다.',
          ja: '煮干しと昆布で出汁を取り、餅はぬるま湯に少し浸してほぐしておきます。'
        },
        {
          'zh-TW': '在高湯中溶解辣椒醬、粗辣椒粉、糖與麥芽糖稀，煮沸形成紅亮湯底。',
          en: 'Whisk gochujang, chili flakes, sugar, and rice/corn syrup into the hot stock.',
          ko: '육수에 고추장, 고춧가루, 설탕, 물엿을 풀어 매콤달콤한 양념 국물을 끓입니다.',
          ja: '出汁にコチュジャン・粉唐辛子・砂糖・水あめを溶かして煮立てます。'
        },
        {
          'zh-TW': '下年糕、魚板片與高麗菜段，中火邊拌邊煮 8–10 分鐘直到醬汁濃稠巴附年糕。',
          en: 'Add rice cakes, sliced fish cakes, and cabbage, stirring gently for 8–10 minutes until glossy and thickened.',
          ko: '떡, 어묵, 양배추를 넣고 저어가며 8~10분간 국물이 걸쭉해질 때까지 졸입니다.',
          ja: '餅・オムク・キャベツを加え、焦げないよう混ぜながらとろみがつくまで煮詰めます。'
        },
        {
          'zh-TW': '起鍋前加入青蔥與對切水煮蛋，撒上熟白芝麻即可趁熱品嚐。',
          en: 'Finish with chopped scallions, boiled eggs, and toasted sesame seeds before serving warm.',
          ko: '대파와 삶은 달걀을 얹고 통깨를 뿌려 마무리합니다.',
          ja: '長ネギとゆで卵を添え、仕上げにいりごまを振って完成です。'
        }
      ]
    },
    audience: {
      suitableFor: [
        { 'zh-TW': '喜歡 Q 彈咀嚼口感（年糕、珍珠粉圓系）與甜辣調味的旅客', en: 'Fans of chewy rice textures (like mochi or boba) and sweet-spicy sauces', ko: '쫄깃한 떡 식감과 매콤달콤한 양념을 좋아하는 분', ja: 'もちもち食感と甘辛い味付けが好きな方' },
        { 'zh-TW': '想用平價銅板體驗首爾夜市與街頭小吃文化的年輕族群', en: 'Budget travelers exploring lively Korean street-market food culture', ko: '부담 없는 가격으로 한국 시장·포장마차 분식을 즐기고 싶은 분', ja: 'リーズナブルに韓国の市場・屋台文化を味わいたい方' },
        { 'zh-TW': '搭配起司或奶油做成玫瑰辣炒年糕（로제）也很受歡迎', en: 'Diners who enjoy creamy twists like cheese or rosé tteokbokki', ko: '치즈나 로제 소스를 곁들인 변형 떡볶이를 즐기는 분', ja: 'チーズやロゼ風などアレンジ系トッポッキが好きな方' }
      ],
      challenges: [
        { 'zh-TW': '「黏彈咀嚼感」對不常吃米糕的歐美旅客常會覺得像橡皮筋；另外「看起來紅但入口先甜後辣」，容易低估其後勁辣度。', en: 'Western diners unaccustomed to chewy mochi-like rice cakes may find the texture gummy; the sweet initial taste also masks a surprisingly fiery finish.', ko: '떡 특유의 쫄깃한 식감이 빵·파스타 문화권에서는 다소 질기게 느껴질 수 있으며, 단맛 뒤에 매운맛이 강하게 올라옵니다.', ja: '欧米圏では餅特有の弾力ある食感が苦手とされる場合も。また、甘さの後に想像以上の辛さがくるため注意が必要です。' },
        { 'zh-TW': '魚板含魚漿與小麥粉，且湯底常為鯷魚高湯，因此並非純素或無麩質料理。', en: 'Fish cakes and anchovy stock mean standard street tteokbokki is neither vegetarian/vegan nor gluten-free.', ko: '어묵과 멸치 육수가 들어가며 밀가루가 포함될 수 있어 채식·글루텐프리 식단은 확인이 필요합니다.', ja: 'オムク（魚練り物）や煮干し出汁、小麦粉が含まれるためベジタリアンやグルテンフリーの方は要注意。' },
        { 'zh-TW': '街頭攤販常以「站食」為主，現場紙杯舀取魚板湯並無太多英文標示。', en: 'Street stalls often involve standing while eating beside other diners, using shared ladles for free paper-cup broth.', ko: '노점에서는 서서 먹는 경우가 많고, 어묵 국물 컵 이용 방식이 낯설 수 있습니다.', ja: '屋台では立ち食いが基本で、紙コップでスープをセルフで飲むスタイルに戸惑うことがあります。' }
      ]
    },
    restaurant: {
      name: '馬福林奶奶辣炒年糕總店（Mabokrim Halmeonijip）',
      localName: '마복림할머니집',
      city: '首爾 Seoul',
      address: '5 Dasan-ro 35-gil, Jung-gu, Seoul',
      addressKo: '서울특별시 중구 다산로35길 5',
      hours: '09:00 – 22:50（每月第2、第4個週一公休）',
      tip: '1953年創立的新堂洞即席辣炒年糕元祖名店，推薦點兩人鍋加上拉麵與炸餃，吃完後用剩餘紅醬炒海苔飯收尾。',
      mapQuery: '마복림할머니집 5 Dasan-ro 35-gil Jung-gu Seoul'
    },
    video: {
      videoId: 'TA3Uo3a9674',
      title: 'Spicy rice cake (Tteokbokki: 떡볶이)',
      channel: 'Maangchi',
      url: 'https://www.youtube.com/watch?v=TA3Uo3a9674',
      sourceNote: '知名韓裔料理創作者 Maangchi 官方 YouTube 頻道教學'
    }
  },

  'yangnyeom-chicken': {
    names: { 'zh-TW': '韓式雙味炸雞', en: 'Yangnyeom Korean Fried Chicken', ko: '양념치킨', ja: 'ヤンニョムチキン' },
    explanations: {
      'zh-TW': '歷經兩段高溫複炸逼出皮下油脂，造就冷掉也依然薄脆的外皮，再均勻拌裹蒜泥、辣椒醬、番茄醬與蜂蜜熬製的黏稠洋釀紅醬，灑上碎花生並搭配酸甜脆爽醃白蘿蔔方丁。',
      en: 'Double-fried for an ultra-thin, glass-crisp shell that stays crunchy under sauce, Korean yangnyeom chicken is tossed in a glossy glaze of garlic, gochujang, ketchup, and honey, sprinkled with crushed peanuts, and paired with cold pickled radish cubes (chicken-mu).',
      ko: '두 번 튀겨 기름기를 빼고 바삭함을 극대화한 닭고기에 마늘, 고추장, 케첩, 물엿으로 만든 매콤달콤한 양념을 버무려 땅콩가루를 올린 치킨입니다. 아삭한 치킨무와 시원한 맥주(치맥)가 완벽한 조합입니다.',
      ja: '二度揚げして余分な脂を落とし薄くカリカリに仕上げたチキンに、ニンニク・コチュジャン・ケチャップ・蜂蜜の甘辛ダレを絡め、砕いたピーナッツを振った名物。さっぱりした大根の酢漬け（チキンム）が相性抜群です。'
    },
    originStory: {
      'zh-TW': '韓式炸雞於 1970 年代受美軍駐韓影響引進首爾，1980 年代初期大邱的創業者（如 Pelicana 與 Mexican Chicken）為了改善冷掉後雞肉乾柴的問題，首創以蒜頭、水飴與韓國辣醬調和的「洋釀（양념）」濕醬包裹法。隨後 2002 年日韓世界盃期間，外送炸雞配啤酒「雞啤（치맥）」徹底成為韓國文化符號。',
      en: 'Introduced after the Korean War, fried chicken evolved in 1980s Daegu when local innovators coated double-fried pieces in sticky garlic-chili glaze to keep them juicy after cooling. By the 2002 World Cup, "chimaek" (chicken + maekju beer) had become a global pop-culture ritual.',
      ko: '1970년대 프라이드치킨 보급 이후 1980년대 초 대구에서 식어도 맛있는 치킨을 만들기 위해 물엿·마늘·고추장 기반의 양념치킨이 개발되었습니다. 2002년 월드컵을 계기로 치킨과 맥주를 즐기는 ‘치맥’ 문화가 정착했습니다.',
      ja: '1970年代に普及したフライドチキンを冷めても美味しく食べるため、1980年代初頭に大邱で水あめ・ニンニク・コチュジャンの甘辛ダレを絡める手法が誕生。2002年W杯を機に「チメク（チキン＋ビール）」文化が定着しました。'
    },
    cookingMethod: {
      time: { 'zh-TW': '45 分鐘', en: '45 min', ko: '45분', ja: '45分' },
      difficulty: { 'zh-TW': '中等', en: 'Medium', ko: '보통', ja: '普通' },
      technique: { 'zh-TW': '澱粉薄衣兩段複炸＋鍋拌掛醬', en: 'Double-frying thin starch batter & quick toss', ko: '두 번 튀기기 + 양념 코팅', ja: '薄衣二度揚げ＋タレ和え' },
      steps: [
        {
          'zh-TW': '雞肉切塊以薑末、蒜粉、米酒、鹽與黑胡椒醃漬 30 分鐘去腥入味。',
          en: 'Marinate chicken pieces with grated ginger, salt, black pepper, and rice wine for 30 minutes.',
          ko: '손질한 닭고기를 소금, 후추, 생강, 청주로 밑간해 잡내를 잡습니다.',
          ja: '鶏肉を塩・胡椒・生姜・料理酒で30分ほど下味をつけます。'
        },
        {
          'zh-TW': '薄裹玉米澱粉或馬鈴薯澱粉糊，先以 165°C 初炸 8–10 分鐘至熟透，撈起靜置 5 分鐘。',
          en: 'Coat thinly in starch batter, fry at 165°C until cooked through, then rest 5 minutes on a rack.',
          ko: '전분 반죽을 얇게 입혀 165℃에서 1차로 튀긴 뒤 5분간 식혀 수분을 날립니다.',
          ja: '片栗粉・コーンスターチの薄衣をつけ、165℃で一度揚げてから5分ほど休ませます。'
        },
        {
          'zh-TW': '油溫拉高至 185°C 複炸 2–3 分鐘至外殼金黃酥脆如薄玻璃。',
          en: 'Re-fry at 185°C for 2–3 minutes until crisp, airy, and deeply golden.',
          ko: '185℃ 고온에서 2~3분간 다시 튀겨 바삭한 식감을 살립니다.',
          ja: '185℃の高温で2〜3分二度揚げしてカリッとした食感に仕上げます。'
        },
        {
          'zh-TW': '另外小火煮稠洋釀醬（蒜泥、辣醬、番茄醬、蜂蜜與少許白醋），關火迅速將熱炸雞拌勻，撒碎花生。',
          en: 'Simmer garlic, gochujang, ketchup, honey, and a splash of vinegar; toss warm chicken quickly and garnish with peanuts.',
          ko: '끓인 양념 소스에 튀긴 닭을 빠르게 버무리고 다진 땅콩과 통깨를 뿌립니다.',
          ja: '煮詰めた甘辛ダレに熱々のチキンを素早く絡め、ピーナッツとごまを振ります。'
        }
      ]
    },
    audience: {
      suitableFor: [
        { 'zh-TW': '跨國接受度極高，幾乎適合所有家庭、年輕人與初訪韓國旅客', en: 'Crowd-pleasing favorite enjoyed across virtually all nationalities and ages', ko: '전 세계 남녀노소 누구에게나 호불호가 적은 대표 인기 메뉴', ja: '世界中で人気のメニュー。家族連れや韓国旅行初心者にもおすすめ' },
        { 'zh-TW': '偏好半半（반반：一半原味或醬油、一半洋釀）一次品嚐兩種口味的人', en: 'Diners who love ordering "ban-ban" (half crispy original/soy garlic, half sweet-spicy)', ko: '후라이드나 간장치킨과 반반으로 다양하게 즐기고 싶은 분', ja: 'ハーフ＆ハーフ（バンバン）で醤油味やプレーンと食べ比べたい方' },
        { 'zh-TW': '夜晚想體驗漢江野餐外送或韓國啤酒吧文化的人', en: 'Travelers eager to try evening "chimaek" (chicken & beer) or Han River delivery', ko: '한강 피크닉이나 밤 문화 ‘치맥’을 경험하고 싶은 분', ja: '夜のチメクや漢江公園でのデリバリー体験を楽しみたい方' }
      ],
      challenges: [
        { 'zh-TW': '部分歐美或日本旅客認為傳統洋釀醬「甜度偏高且略顯黏膩」，偏好改點醬油蒜味（간장）或蜂蜜原味。', en: 'Diners preferring savory over sweet-sticky glazes may find classic yangnyeom overly sugary—opt for soy-garlic (ganjang) instead.', ko: '단맛을 덜 선호하는 서구·일본 방문객에게는 양념이 다소 달고 끈적하게 느껴질 수 있어 간장치킨을 추천합니다.', ja: '甘め・粘り気のあるタレが苦手な方は、醤油ニンニク味（カンジャン）やプレーンの方が食べやすい場合があります。' },
        { 'zh-TW': '頂端常灑上「碎花生或堅果」，對花生過敏者務必事先告知去花生。', en: 'Crushed peanuts are a common topping; always alert staff regarding nut allergies.', ko: '땅콩가루가 올라가는 경우가 많아 견과류 알레르기가 있다면 미리 빼 달라고 요청하세요.', ja: '仕上げに砕いたピーナッツを振ることが多いため、ナッツアレルギーの方は事前にお伝えください。' },
        { 'zh-TW': '韓國炸雞預設為「整隻份量（含帶骨關節）」，對獨旅者偏大；可尋找提供無骨（순살）或半隻的店家。', en: 'Standard orders are an entire bone-in chicken (huge for solo diners); look for boneless (sunsal) or half-portion options.', ko: '기본 주문이 한 마리 단위라 혼밥하기 양이 많으므로 순살이나 반 마리 메뉴를 찾는 것이 좋습니다.', ja: '基本が丸ごと1羽分のボリュームのため、一人旅なら骨なし（スンサル）やハーフサイズを探しましょう。' }
      ]
    },
    restaurant: {
      name: '橋村炸雞 大邱東城路店（Kyochon Chicken）',
      localName: '교촌치킨 대구 동성로점',
      city: '大邱 Daegu（發源地）',
      address: '93 Dongseong-ro 3-gil, Jung-gu, Daegu',
      addressKo: '대구광역시 중구 동성로3길 93',
      hours: '12:00 – 00:00（實際時段依門市公告微調）',
      tip: '韓國炸雞品牌發源地大邱的指標分店，除了經典醬油與辣味系列，也能感受當地蓬勃的炸雞啤酒文化。',
      mapQuery: '교촌치킨 대구 동성로점 93 Dongseong-ro 3-gil Daegu'
    },
    video: {
      videoId: '5W93wN0HDfE',
      title: 'Korean Fried Chicken (Yangnyeom-tongdak: 양념통닭)',
      channel: 'Maangchi',
      url: 'https://www.youtube.com/watch?v=5W93wN0HDfE',
      sourceNote: '知名韓裔料理創作者 Maangchi 官方 YouTube 頻道教學'
    }
  },

  naengmyeon: {
    names: { 'zh-TW': '平壤水冷麵', en: 'Pyongyang Mul-Naengmyeon', ko: '평양 물냉면', ja: '平壌冷麺' },
    explanations: {
      'zh-TW': '以高比例蕎麥粉壓製出淡雅樸實、易咬斷的細麵，浸泡在澄澈冰涼的牛骨與水蘿蔔泡菜（동치미）雙重冷湯中，覆上韓牛腱薄片、水煮蛋、黃瓜與梨片。滋味清雅回甘，展現朝鮮北方極簡的飲食美學。',
      en: 'Delicate buckwheat noodles served in a crystal-clear, icy broth blending chilled beef brisket stock with tangy dongchimi radish water kimchi. Topped with lean beef slices, pear, cucumber, and egg, Pyongyang naengmyeon prizes quiet purity and nutty aroma.',
      ko: '메밀 함량이 높은 담백한 면을 맑고 시원한 양지 육수와 동치미 국물에 말아 편육, 배, 오이, 삶은 달걀을 올린 평안도 대표 음식입니다. 슴슴하면서도 깊은 여운이 특징입니다.',
      ja: '香り高い蕎麦粉の細麺を、澄んだ冷たい牛出汁と水大根キムチ（トンチミ）のスープに浸した北朝鮮・平壌発祥の冷麺。淡白で繊細な旨味の余韻が特徴です。'
    },
    originStory: {
      'zh-TW': '冷麵原本並非盛夏料理，而是北韓嚴冬的節慶暖屋美食！古人會在燒熱炕頭（온돌）的冬夜，坐在暖地上喝著院子醬缸裡自然結薄冰的水蘿蔔冷湯，配著蕎麥麵驅除屋內燥熱。1950年代韓戰爆發後，許多平壤與咸興居民南遷首爾開設老店（如又來屋、乙支麵屋），使冷麵成為南韓盛夏與燒烤解膩的經典。',
      en: 'Surprisingly, naengmyeon began as a winter dish eaten inside intensely heated ondol-floor rooms, using naturally chilled dongchimi brine from buried winter jars. After the Korean War, northern refugees brought the craft south to Seoul, where it evolved into both a summer refresher and a post-BBQ palate cleanser.',
      ko: '원래 냉면은 겨울철 따뜻한 온돌방 안에서 살얼음 낀 동치미 국물과 함께 즐기던 겨울 음식이었습니다. 한국전쟁 이후 실향민들이 서울로 내려와 노포를 열며 사계절 사랑받는 별미이자 고기 후식 메뉴로 자리 잡았습니다.',
      ja: '実はもともと冬の料理で、オンドルで暖められた部屋の中で凍った水キムチ（トンチミ）と一緒に食べていました。朝鮮戦争後に北の出身者がソウルで老舗を開き、夏の定番・焼肉の締めへと広まりました。'
    },
    cookingMethod: {
      time: { 'zh-TW': '3 小時（含冷藏澄湯）', en: '3 hr (incl. chilling)', ko: '3시간 (육수 냉각 포함)', ja: '3時間（スープ冷却含む）' },
      difficulty: { 'zh-TW': '困難', en: 'Advanced', ko: '어려움', ja: '難しい' },
      technique: { 'zh-TW': '低脂牛湯澄清冷卻＋水蘿蔔發酵', en: 'Clarified chilled beef broth + fermented dongchimi', ko: '맑은 육수 냉각 + 메밀면 삶기', ja: '牛出汁の冷却澄まし＋蕎麦麺ゆで' },
      steps: [
        {
          'zh-TW': '牛腱肉加洋蔥、大蔥、大蒜與白胡椒慢熬 2 小時，徹底濾油後放涼冷藏使表面凝脂撇除。',
          en: 'Simmer beef brisket with aromatics for 2 hours, strain thoroughly, then chill completely and skim off every trace of solidified fat.',
          ko: '소고기 양지와 채소를 2시간 푹 끓여 식힌 뒤 굳은 기름을 말끔히 걷어냅니다.',
          ja: '牛ブリスケットと香味野菜を2時間煮込み、完全に冷やして固まった脂を丁寧に取り除きます。'
        },
        {
          'zh-TW': '將澄澈牛湯與微酸發酵的水蘿蔔泡菜汁（동치미）依比例調和，冷凍至半冰沙狀態。',
          en: 'Blend clarified beef broth with tangy fermented dongchimi brine and chill until delicately icy.',
          ko: '맑은 소고기 육수와 톡 쏘는 동치미 국물을 비율대로 섞어 살얼음이 살짝 어는 온도로 식힙니다.',
          ja: '澄んだ牛スープとトンチミの漬け汁を合わせ、薄氷が張るほど冷やします。'
        },
        {
          'zh-TW': '蕎麥麵以滾水快煮約 1 分鐘後立即投入冰水反覆搓洗，去除多餘澱粉並呈現清爽筋度。',
          en: 'Boil buckwheat noodles briefly (~1 min), then rinse aggressively in ice water to wash off starch and tighten texture.',
          ko: '메밀면을 끓는 물에 1분 내외로 삶아 곧바로 얼음물에 비벼 헹궈 전분기를 빼 냅니다.',
          ja: '蕎麦麺を1分ほど茹で、氷水でぬめりを取るようにしっかり洗い締めます。'
        },
        {
          'zh-TW': '捲起麵團置入銅碗，倒入冷湯並排上牛肉片、水梨片、醃蘿蔔與水煮蛋即可上桌。',
          en: 'Coil noodles in a cold bowl, ladle icy broth, and garnish with beef slices, pear, pickled radish, and halved egg.',
          ko: '그릇에 사리를 말아 담고 육수를 부은 뒤 편육·배·오이·달걀을 얹어 냅니다.',
          ja: '器に麺を盛り冷スープを注ぎ、牛肉・梨・きゅうり・ゆで卵を添えます。'
        }
      ]
    },
    audience: {
      suitableFor: [
        { 'zh-TW': '喜愛清爽淡雅湯頭、欣賞日本蕎麦或清湯風味的饕客', en: 'Diners who love subtle, refined flavors similar to chilled Japanese soba', ko: '슴슴하고 깊은 육수 맛과 메밀 향을 음미하는 미식가', ja: '出汁の繊細な風味や冷たい蕎麦を愛するグルメな方' },
        { 'zh-TW': '盛夏怕熱、不吃辣或剛吃完油膩烤肉想清口解膩的人', en: 'Ideal in hot summers, for spice-sensitive eaters, or as a palate cleanser after BBQ', ko: '무더운 여름이나 고기를 먹은 뒤 입안을 개운하게 정리하고 싶은 분', ja: '夏バテ時、辛いものが苦手な方、焼肉の締めにさっぱり食べたい方' },
        { 'zh-TW': '無麩質飲食者可特別確認「純蕎麥（순메밀）」比例高的老店', en: 'Buckwheat lovers seeking authentic high-buckwheat noodles', ko: '순메밀의 구수한 향을 제대로 느껴보고 싶은 분', ja: '十割に近い香り高い蕎麦麺を味わいたい方' }
      ],
      challenges: [
        { 'zh-TW': '初次品嚐者常覺得平壤冷麵「幾乎沒味道（像冰白開水配淡鹽水）」！這其實是道地特色，務必先喝一口原味清湯再視喜好加入少量黃芥末與白醋。', en: 'First-timers are often shocked by how subtle ("bland") the unsweetened broth tastes—sip it plain first before adding vinegar and mustard.', ko: '처음 먹는 외국인들은 간이 약해 맹물처럼 느낄 수 있으나, 먼저 원육수를 음미한 뒤 식초와 겨자를 조금씩 넣는 것이 좋습니다.', ja: '最初は「味が薄い」と感じる旅行者が多いですが、まずはそのまま飲み、後からお酢とからしを少量加えるのが通の楽しみ方。' },
        { 'zh-TW': '湯裡飄著「碎冰塊與肉湯」，對習慣喝熱湯的華人與部分歐美旅客需要心理準備；另外若點成鹹興冷麵，地瓜澱粉麵條非常彈韌，店家會提供剪刀剪成十字。', en: 'Ice floating in savory meat broth feels unusual to Western and Chinese diners raised on piping-hot soups.', ko: '따뜻한 국물에 익숙한 중화권·서구권 방문객에게는 얼음이 동동 뜬 고기 육수가 낯설 수 있습니다.', ja: '肉スープに氷が浮かぶ冷たさは、温かい汁物に慣れた方に少し驚きがあるかもしれません。' }
      ]
    },
    restaurant: {
      name: '又來屋（Woo Lae Oak）',
      localName: '우래옥',
      city: '首爾 Seoul',
      address: '62-29 Changgyeonggung-ro, Jung-gu, Seoul',
      addressKo: '서울특별시 중구 창경궁로 62-29',
      hours: '11:30 – 21:00（每週一公休）',
      tip: '1946年開業的平壤冷麵殿堂級名店，以濃郁韓牛清湯底著稱，非常適合平壤冷麵新手入門！也可加點烤韓牛排骨（불고기）同享。',
      mapQuery: '우래옥 62-29 Changgyeonggung-ro Jung-gu Seoul'
    },
    video: {
      videoId: 'QIgLSko7Kmc',
      title: 'Cold noodle soup (Mul-naengmyeon: 물냉면)',
      channel: 'Maangchi',
      url: 'https://www.youtube.com/watch?v=QIgLSko7Kmc',
      sourceNote: '知名韓裔料理創作者 Maangchi 官方 YouTube 頻道教學'
    }
  },

  dakgalbi: {
    names: { 'zh-TW': '春川辣炒雞排', en: 'Chuncheon Dakgalbi', ko: '춘천 닭갈비', ja: '春川タッカルビ' },
    explanations: {
      'zh-TW': '去骨雞腿肉先以辣椒醬、蒜泥、薑與米酒醃漬入味，再與高麗菜、番薯片、條狀年糕與紫蘇葉在巨大黑鐵盤上熱炒，紅亮辛香撲鼻。吃到尾聲務必保留醬底加點白飯、海苔與香油做成焦香鐵盤炒飯（볶음밥）。',
      en: 'Boneless chicken thigh marinated in gochujang, garlic, and ginger is stir-fried tableside on a giant cast-iron skillet alongside cabbage, sweet potato slices, rice cakes, and perilla leaves. Saving the savory pan drippings for final seaweed fried rice is mandatory.',
      ko: '양념에 재운 닭다리살을 양배추, 고구마, 떡, 깻잎과 함께 커다란 무쇠 철판에 볶아 먹는 춘천의 대표 향토요리입니다. 마무리로 김가루와 참기름을 넣어 볶는 볶음밥이 하이라이트입니다.',
      ja: 'コチュジャンダレに漬け込んだ鶏もも肉を、キャベツ・さつまいも・トック・エゴマの葉と一緒に巨大な鉄板で豪快に炒める春川名物。〆に海苔とごま油で仕上げるチャーハン（ポックンパッ）が絶品です。'
    },
    originStory: {
      'zh-TW': '1960年代春川肉品昂貴，當地經營小餐館的店主為了讓附近的軍人與大學生能吃飽，改以價格親民的雞腿肉抹上烤肉辣醬置於炭火上烤製，稱作「雞肋（닭불고기）」。後來店家換用可一次翻炒大量蔬菜與年糕的大型鐵盤，平價又豐盛的「春川辣炒雞排」遂迅速走紅全國。',
      en: 'Born in 1960s Chuncheon as an inexpensive alternative to pork ribs for local soldiers and students, chicken was marinated like BBQ pork and grilled over coal before switching to large iron pans loaded with filling cabbage, sweet potatoes, and rice cakes.',
      ko: '1960년대 돼지고기가 귀하던 시절, 춘천의 서민과 군인·학생들을 위해 저렴한 닭고기를 돼지갈비처럼 양념해 굽던 ‘닭불고기’에서 유래했습니다. 이후 푸짐한 채소와 함께 대형 철판에 볶는 현재의 형태로 발전했습니다.',
      ja: '1960年代、豚肉が高価だった時代に春川の学生や兵士でも手軽に食べられるよう、鶏肉を豚カルビ風に味付けして焼いたのが始まりです。のちに野菜や餅と鉄板で炒める現在のスタイルになりました。'
    },
    cookingMethod: {
      time: { 'zh-TW': '35 分鐘', en: '35 min', ko: '35분', ja: '35分' },
      difficulty: { 'zh-TW': '簡單', en: 'Easy', ko: '쉬움', ja: '簡単' },
      technique: { 'zh-TW': '醬料醃漬＋鑄鐵盤高溫翻炒收汁', en: 'Marinated cast-iron pan stir-frying', ko: '양념 숙성 + 대형 철판 볶음', ja: 'タレ漬け込み＋鉄板豪快炒め' },
      steps: [
        {
          'zh-TW': '去骨雞腿肉切塊，與辣椒醬、粗辣椒粉、醬油、蒜泥、薑末、糖稀與咖哩粉混合冷藏醃漬至少 30 分鐘。',
          en: 'Marinate bite-sized chicken thighs in gochujang, chili flakes, soy sauce, garlic, ginger, syrup, and a pinch of curry powder.',
          ko: '닭다리살에 고추장, 고춧가루, 간장, 다진 마늘, 물엿, 카레가루 약간을 섞어 30분 이상 재웁니다.',
          ja: '一口大の鶏もも肉をコチュジャン・醤油・ニンニク・水あめ・少量のカレー粉で漬け込みます。'
        },
        {
          'zh-TW': '寬大鐵盤刷油，鋪上高麗菜、番薯厚片、洋蔥、年糕與醃雞肉，中大火拌炒。',
          en: 'Spread cabbage, sweet potato slices, onions, rice cakes, and marinated chicken on an oiled skillet over medium-high heat.',
          ko: '달군 철판에 양배추, 고구마, 양파, 떡, 양념 닭고기를 함께 올리고 중강불로 볶습니다.',
          ja: '鉄板にキャベツ・さつまいも・玉ねぎ・餅・鶏肉を広げ、中強火で炒めます。'
        },
        {
          'zh-TW': '高麗菜出水釋出自然甜味後持續翻炒，確認雞肉與番薯熟透且醬料濃亮包裹。',
          en: 'Keep tossing as cabbage releases sweet moisture until chicken and sweet potatoes are tender and glazed.',
          ko: '채소 수분이 배어나와 타지 않게 저으며 닭고기와 고구마가 완전히 익을 때까지 볶습니다.',
          ja: '野菜の水分で焦げないように炒め続け、鶏肉とさつまいもに火が通り照りが出たら完成。'
        },
        {
          'zh-TW': '加入切條紫蘇葉提香（亦可融化莫札瑞拉起司），最後用剩餘醬汁拌炒白飯與海苔酥收尾。',
          en: 'Stir in perilla leaves (plus optional melted mozzarella), then fry rice and seaweed flakes in the leftover pan sauce.',
          ko: '깻잎을 넣어 향을 내고(기호에 따라 치즈 추가), 남은 양념에 밥과 김가루를 볶아 마무리합니다.',
          ja: '仕上げにエゴマの葉を加え（好みでチーズを溶かし）、残ったタレで海苔チャーハンを作ります。'
        }
      ]
    },
    audience: {
      suitableFor: [
        { 'zh-TW': '不吃牛豬肉的旅客（雞肉為主，特別適合家庭與學生團體）', en: 'Travelers avoiding pork or beef who still want authentic Korean group BBQ energy', ko: '소고기·돼지고기를 피하는 여행객과 가족·친구 단체 식사', ja: '豚肉や牛肉が苦手な方でも韓国らしい鉄板料理を囲める' },
        { 'zh-TW': '喜歡辣炒、濃郁甜辣與牽絲起司瀑布搭配的起司控', en: 'Cheese lovers—adding molten mozzarella mellows the chili into savory bliss', ko: '치즈 사리나 볶음밥 등 푸짐한 조합을 좋아하는 분', ja: 'チーズタッカルビや〆のポックンパッが好きな方' },
        { 'zh-TW': '冬天前往江原道滑雪、賞楓或南怡島旅遊的一日遊饕客', en: 'Day-trippers visiting Nami Island or Gangwon ski resorts', ko: '남이섬·춘천 당일치기 여행을 즐기는 방문객', ja: '南怡島や春川日帰り旅を楽しむ旅行者' }
      ],
      challenges: [
        { 'zh-TW': '紅醬油煙容易噴濺到淺色衣物，幾乎必須穿戴店家提供的圍裙。', en: 'Red sauce spatters energetically during tableside stir-frying—definitely wear the paper/cloth apron provided.', ko: '철판에서 양념이 튀기 쉬우므로 밝은 옷에는 반드시 앞치마를 착용하는 것이 좋습니다.', ja: '鉄板から赤いタレが飛びやすいため、提供されるエプロンは必ず着用しましょう。' },
        { 'zh-TW': '紫蘇葉與略帶甜味的番薯片、年糕與微辣雞肉同盤，部分歐美旅客會對「鹹辣主菜搭配甜番薯」感到意外；辣度也可事先告知「不要太辣（덜 맵게）」。', en: 'Sweet potato slices in a spicy savory chicken stir-fry can surprise Western palates; ask for "deol maepge" for mild spice.', ko: '매운 양념 속 달달한 고구마와 깻잎 향이 외국인에게 낯설 수 있으니 맵기 조절(덜 맵게)을 요청할 수 있습니다.', ja: '辛口ダレの中の甘いさつまいもとエゴマの香りの組み合わせが新鮮。辛さ控えめ（トルメッケ）も可能です。' }
      ]
    },
    restaurant: {
      name: '友美辣炒雞排 總店（Woo Mi Dakgalbi）',
      localName: '우미닭갈비 본점',
      city: '春川 Chuncheon',
      address: '4 Geumgang-ro 62beon-gil, Chuncheon-si, Gangwon-do',
      addressKo: '강원특별자치도 춘천시 금강로62번길 4',
      hours: '09:30 – 20:00（售完可能提早打烊）',
      tip: '1970年開業，坐落春川明洞辣炒雞排街入口的老字號代表店，可搭配起司或烏龍麵，吃完再加點鐵盤炒飯。',
      mapQuery: '우미닭갈비 본점 4 Geumgang-ro 62beon-gil Chuncheon'
    },
    video: {
      videoId: 'JWccdweoVQg',
      title: 'Spicy chicken and vegetables (Dakgalbi: 닭갈비)',
      channel: 'Maangchi',
      url: 'https://www.youtube.com/watch?v=JWccdweoVQg',
      sourceNote: '知名韓裔料理創作者 Maangchi 官方 YouTube 頻道教學'
    }
  },

  'dwaeji-gukbap': {
    names: { 'zh-TW': '釜山豬肉湯飯', en: 'Busan Dwaeji Gukbap', ko: '부산 돼지국밥', ja: '釜山テジクッパ' },
    explanations: {
      'zh-TW': '以豬大骨與豬肉長時間熬煮出乳白香醇高湯，淋在熱白飯與軟嫩水煮豬肉片（수육）之上。最地道吃法是依個人口味自行加入蝦醬（새우젓）、辣拌韭菜（부추무침）與紅辣醬（다대기），調出屬於自己的濃淡比例。',
      en: 'Tender sliced boiled pork (suyuk) and warm rice bathed in a soothing milky pork-bone broth. Served nearly unseasoned so each diner customizes the bowl with salted fermented shrimp (saeujeot), seasoned garlic chives, and spicy dadaegi paste.',
      ko: '돼지 사골을 오래 고아 낸 뽀얀 육수에 수육과 밥을 말아 내는 부산의 대표 국밥입니다. 간을 세게 하지 않아 새우젓, 부추무침, 다대기로 직접 간을 맞춰 먹는 것이 매력입니다.',
      ja: '豚骨をじっくり煮込んだ白濁スープにご飯と柔らかい茹で豚（スユク）を合わせた釜山名物。薄味で提供され、アミの塩辛・ニラ和え・タデギ（辛味噌）で自分好みに味を調えます。'
    },
    originStory: {
      'zh-TW': '1950年韓戰期間，大批難民湧入南方港都釜山，物資極為匱乏。當地居民與難民便利用美軍基地周邊與市場取得價格低廉的豬骨、豬頭肉與內臟長時間熬湯，搭配熱飯與韭菜做成能快速充飢、暖身又便宜的「豬肉湯飯」，就此成為釜山人堅韌生活記憶的象徵。',
      en: 'During the 1950 Korean War when refugees poured into Busan, cooks simmered inexpensive pork bones, meat scraps, and offal for hours to create a deeply nourishing, affordable one-bowl meal with rice and chives—forever becoming Busan’s culinary emblem.',
      ko: '1950년 한국전쟁 당시 피란민들이 부산으로 몰려들었을 때, 구하기 쉬운 돼지 뼈와 고기를 푹 고아 밥을 말아 먹으며 배를 채우던 데서 유래했습니다. 오늘날 부산의 역사와 정을 상징하는 대표 음식입니다.',
      ja: '1950年の朝鮮戦争時、避難民が集まった釜山で手に入りやすい豚骨と肉を煮込み、ご飯を入れて手軽にエネルギーを補給したことから始まりました。釜山の歴史を象徴する一品です。'
    },
    cookingMethod: {
      time: { 'zh-TW': '4 小時', en: '4 hr', ko: '4시간', ja: '4時間' },
      difficulty: { 'zh-TW': '中等', en: 'Medium', ko: '보통', ja: '普通' },
      technique: { 'zh-TW': '川燙去腥＋大火乳化豬骨白湯', en: 'Blanching + rolling boil pork-bone emulsion', ko: '초벌 데치기 + 사골 강불 우리기', ja: '下茹で＋強火白濁スープ煮込み' },
      steps: [
        {
          'zh-TW': '豬骨先泡冷水 1 小時去血水，入滾水川燙 10 分鐘後徹底刷洗乾淨。',
          en: 'Soak pork bones in cold water to draw out blood, blanch 10 minutes, and scrub clean under running water.',
          ko: '돼지 뼈를 찬물에 담가 핏물을 빼고, 끓는 물에 10분간 데쳐 깨끗이 씻어냅니다.',
          ja: '豚骨を水に浸けて血抜きし、10分ほど下茹でして丁寧に洗い流します。'
        },
        {
          'zh-TW': '加入薑片、大蔥、洋蔥與月桂葉大火滾煮 3–4 小時，釋出膠質並乳化為奶白湯頭。',
          en: 'Boil hard with ginger, scallions, onion, and aromatics for 3–4 hours until creamy and milky white.',
          ko: '생강, 대파, 양파를 넣고 강불로 3~4시간 푹 끓여 뽀얀 육수를 우립니다.',
          ja: '生姜・長ネギ・玉ねぎを加えて強火で3〜4時間煮込み、乳白色のスープに仕上げます。'
        },
        {
          'zh-TW': '另將豬五花或前腿肉放入湯中同煮至軟嫩，撈出放涼後逆紋切薄片（수육）。',
          en: 'Simmer pork shoulder or belly until tender, rest briefly, and slice thinly across the grain.',
          ko: '돼지고기 앞다리살이나 삼겹살을 함께 삶아 건진 뒤 얇게 썹니다.',
          ja: '豚肩ロースやバラ肉を一緒に柔らかく煮て、薄切りにします。'
        },
        {
          'zh-TW': '預熱黑陶鍋放入熱飯與肉片，淋滾燙高湯，搭配韭菜、蝦醬、辣醬與蘿蔔泡菜上桌。',
          en: 'Place rice and sliced pork in a hot bowl, ladle boiling broth, and serve with chives, saeujeot, dadaegi, and radish kimchi.',
          ko: '달군 뚝배기에 밥과 수육을 담고 뜨거운 육수를 부어 부추·새우젓·다대기·깍두기와 냅니다.',
          ja: '温めた土鍋にご飯と豚肉を入れ、熱々スープを注いでニラ・塩辛・タデギ・カクテキを添えます。'
        }
      ]
    },
    audience: {
      suitableFor: [
        { 'zh-TW': '喜歡日式豚骨拉麵、台灣黑白切或溫潤濃湯的亞洲旅客', en: 'Fans of silky Japanese tonkotsu ramen or gentle, restorative meat soups', ko: '진한 사골 국물이나 일본 돈코츠 라멘을 좋아하는 분', ja: '豚骨ラーメンや優しいコクのあるスープが好きな日本・アジア圏の旅行者' },
        { 'zh-TW': '不吃辣者與早餐／消夜想吃溫暖無負擔一碗飯的獨旅者', en: 'Mild-food lovers and solo travelers craving comforting breakfast or late-night warmth', ko: '아침 식사나 해장, 혼밥으로 속 편한 국밥을 찾는 분', ja: '辛いものが苦手な方、朝食や一人旅の温かい一食に' },
        { 'zh-TW': '可自由調整鹹度與辣度（甚至可點「肉湯分離」따로국밥）', en: 'Diners wanting custom seasoning—order "ttaro-gukbap" if you prefer rice served separately', ko: '밥과 국을 따로 먹고 싶다면 ‘따로국밥’으로 주문 가능합니다', ja: 'ご飯を別盛りにしたい場合は「タロクッパ」と注文できます' }
      ],
      challenges: [
        { 'zh-TW': '「蝦醬（새우젓）」本身帶有明顯發酵海腥與高鹹度，初次加入務必每次半小匙試味；此外有的人可能對豬大骨湯略帶的豬肉味敏感。', en: 'Salted fermented shrimp (saeujeot) tastes intensely briny and pungent—add half a spoon at a time. Sensitive diners may also notice a subtle pork-bone aroma.', ko: '간을 맞추는 새우젓의 젓갈 향이 강할 수 있으니 조금씩 넣어 간을 보고, 일부는 특유의 돼지 육향을 낯설어할 수 있습니다.', ja: '味付け用のアミの塩辛は塩気と発酵臭が強いため少量ずつ入れましょう。また、店によっては豚骨特有の香りが強い場合があります。' },
        { 'zh-TW': '不吃豬肉者（清真／猶太潔食／素食）不適合；點選「綜合湯飯（섞어국밥）」會包含豬肚與內臟（순대、내장），初次嘗試者建議先選純肉「돼지국밥」。', en: 'Do not confuse plain dwaeji gukbap with "seokkeo" (mixed offal/blood sausage), which includes intestines that may surprise newcomers.', ko: '‘섞어국밥’이나 ‘내장국밥’에는 부속고기가 들어가므로 처음이라면 순수 살코기 위주인 돼지국밥을 추천합니다.', ja: '「ソッコクッパ」にはホルモンやスンデが入るため、苦手な方は純粋な肉入りの「テジクッパ」を選びましょう。' }
      ]
    },
    restaurant: {
      name: '雙胞胎豬肉湯飯 總店（Ssangdunggi Dwaeji Gukbap）',
      localName: '쌍둥이돼지국밥 본점',
      city: '釜山 Busan',
      address: '35-1 UN Pyeonghwa-ro, Nam-gu, Busan',
      addressKo: '부산광역시 남구 유엔평화로 35-1',
      hours: '09:00 – 22:00',
      tip: '釜山人氣極高的代表老店，湯頭幾乎沒有腥味且肉量厚實大方，鄰近大淵站，深受在地人與各國旅客喜愛。',
      mapQuery: '쌍둥이돼지국밥 본점 35-1 UN Pyeonghwa-ro Busan'
    },
    video: {
      videoId: 'ZQ82dvK1u0s',
      title: 'The BEST Pork Soup in Korea, Busan Style!',
      channel: 'Seonkyoung Longest',
      url: 'https://www.youtube.com/watch?v=ZQ82dvK1u0s',
      sourceNote: '韓裔料理 YouTuber Seonkyoung Longest 官方頻道教學'
    }
  },

  heukdwaeji: {
    names: { 'zh-TW': '濟州炭烤黑豬肉', en: 'Jeju Charcoal Black Pork', ko: '제주 숯불 흑돼지', ja: '済州島黒豚炭火焼き' },
    explanations: {
      'zh-TW': '濟州島特有黑豬以緊實彈性、甘甜豐厚油花與帶皮 Q 彈口感聞名。最經典吃法是在白炭火烤網上厚切直烤，趁熱沾取烤網上持續滾沸的濟州「鳀魚發酵醬（멜젓）」與粗海鹽，展現海島火山風土的狂野鮮美。',
      en: 'Jeju’s heritage black pork is celebrated for its chewy rind, rich marbling, and clean nutty fat. Thick-cut steaks are grilled over charcoal and dipped straight into simmering fermented anchovy sauce (meljeot) heated right on the grill grate.',
      ko: '제주 토종 흑돼지의 쫄깃한 껍데기와 고소한 지방층을 숯불에 두툼하게 구워 먹는 제주 대표 요리입니다. 불판 위에서 보글보글 끓인 멸치젓갈(멜젓)에 콕 찍어 먹으면 제주 바다의 감칠맛이 퍼집니다.',
      ja: '済州島名物の黒豚は、引き締まった肉質と甘みのある脂、弾力ある皮が魅力。炭火で厚切りに焼き、網の上で煮立てたカタクチイワシの塩辛（メルジョッ）につけて味わいます。'
    },
    originStory: {
      'zh-TW': '濟州島火山地形土壤貧瘠、過去難以種植稻米，家家戶戶在傳統茅草屋後方飼養體型小巧卻抗病力強的黑毛豬，不僅作為重要肉食來源，亦融入在地祭祀與婚喪喜慶（dombe-gogi 水煮肉盤）。今日濟州更以低溫熟成與粗切炭烤工藝，將黑豬肉打造成全韓最炙手可熱的頂級燒烤體驗。',
      en: 'Because Jeju’s volcanic soil made rice farming scarce, islanders historically raised hardy black pigs in backyard stone enclosures for festivals and weddings. Modern aging methods and roaring charcoal grills transformed this island staple into Korea’s most sought-after BBQ.',
      ko: '화산섬 제주의 척박한 환경에서 척박함을 견디며 자란 흑돼지는 예로부터 제주의 혼례와 잔치에 빠지지 않는 귀한 음식이었습니다. 오늘날 숙성 기술과 숯불 구이가 더해져 세계인이 찾는 명물이 되었습니다.',
      ja: '火山灰土壌で稲作が難しかった済州島では、古くから丈夫な在来黒豚が冠婚葬祭のごちそうとして大切に育てられてきました。現代では熟成炭火焼きとして韓国最高峰の焼肉と称されます。'
    },
    cookingMethod: {
      time: { 'zh-TW': '30 分鐘', en: '30 min', ko: '30분', ja: '30分' },
      difficulty: { 'zh-TW': '簡單', en: 'Easy', ko: '쉬움', ja: '簡単' },
      technique: { 'zh-TW': '乾濕熟成＋白炭厚切高溫鎖汁', en: 'Dry/wet aging + high-heat charcoal searing', ko: '숙성 후 참숯 직화 굽기', ja: '熟成肉＋炭火厚切り強火焼き' },
      steps: [
        {
          'zh-TW': '選用經過數日低溫熟成的帶皮濟州黑豬五花或豬梅花厚片，表面撒粗海鹽。',
          en: 'Start with thick skin-on aged Jeju black pork belly or collar seasoned lightly with coarse sea salt.',
          ko: '저온 숙성한 두툼한 껍데기 포함 제주 흑돼지 오겹살·목살에 굵은 소금을 뿌립니다.',
          ja: '数日熟成させた皮付き厚切り済州黒豚（オギョプサル・モクサル）に粗塩を振ります。'
        },
        {
          'zh-TW': '同時將裝有濟州鳀魚醬（멜젓）、青陽辣椒圈、蒜片與燒酒的小鋼杯擺上炭火烤網加熱煮沸。',
          en: 'Set a small metal dish of fermented anchovy sauce (meljeot) with sliced garlic, green chili, and soju right on the grill.',
          ko: '멸치젓갈에 다진 마늘, 청양고추, 소주 약간을 넣어 불판 위에서 함께 끓입니다.',
          ja: '小皿に入れたメルジョッ（イワシの塩辛）にニンニク・青唐辛子・焼酎を加えて網の上で煮立てます。'
        },
        {
          'zh-TW': '高溫快煎厚切肉排外皮至金黃焦脆，由店員剪成大塊方塊鎖住肉汁並留待微粉紅熟度翻面。',
          en: 'Sear thick slabs over glowing charcoal until blistered, snip into hearty cubes, and turn until juicy inside.',
          ko: '센 숯불에 겉을 바삭하게 시어링한 뒤 두툼하게 잘라 육즙을 가두며 익힙니다.',
          ja: '強火の炭火で表面を香ばしく焼き固め、サイコロ状に切って肉汁を閉じ込めながら焼きます。'
        },
        {
          'zh-TW': '夾起烤肉沾煮沸鳀魚醬或搭配山葵、明太子、生菜包肉享用。',
          en: 'Dip sizzling cubes into hot meljeot, or enjoy simply with wasabi, flaky salt, or pickled greens.',
          ko: '잘 익은 고기를 끓는 멜젓이나 소금, 와사비에 찍어 곁들임 반찬과 함께 먹습니다.',
          ja: '熱々のメルジョッにくぐらせるか、粗塩・わさび・付け合わせの漬物と一緒に味わいます。'
        }
      ]
    },
    audience: {
      suitableFor: [
        { 'zh-TW': '追求極致肉質口感、喜歡帶皮 Q 彈油脂的燒烤愛好者', en: 'Serious BBQ connoisseurs looking for richer texture and crispy pork rind', ko: '육즙 가득한 숙성 돼지고기와 바삭한 껍데기를 사랑하는 미식가', ja: '極上の肉質と皮付き黒豚の弾力を味わいたい焼肉ファン' },
        { 'zh-TW': '濟州島旅遊必吃清單、多數名店皆有專人代烤非常輕鬆', en: 'Jeju travelers—top spots grill the thick cuts tableside for you', ko: '전문 직원이 직접 맛있게 구워주는 편안한 식사를 원하는 분', ja: 'スタッフが完璧に焼いてくれるため、楽に最高の味を楽しみたい方' }
      ],
      challenges: [
        { 'zh-TW': '濟州靈魂沾醬「鳀魚醬（멜젓）」發酵魚腥味非常濃厚，不少歐美與不喜魚露的旅客難以適應；不敢沾鳀魚醬時，直接沾粗海鹽、山葵或包飯醬也極為美味！', en: 'Meljeot (bubbling fermented anchovy sauce) has an assertive fishy-funky aroma that divides first-timers—feel free to use simple sea salt or wasabi instead.', ko: '제주 특유의 멜젓은 비릿하고 짭짤한 발효 향이 강해 외국인에게 호불호가 크므로, 소금·와사비·쌈장을 먼저 시도해 보세요.', ja: '名物のメルジョッ（イワシの塩辛）は魚の発酵臭が非常に強く苦手な方も多いので、まずは粗塩やわさびで試すのが安心です。' },
        { 'zh-TW': '帶皮厚切黑豬的皮層偏具嚼勁，牙口較弱或偏好軟嫩瘦肉者建議多點梅花肉（목살）。', en: 'Thick skin-on cuts can feel pleasantly chewy (bordering on rubbery to some); ask for collar (moksal) for leaner tenderness.', ko: '오겹살 껍데기의 쫄깃한 식감이 낯선 경우 부드러운 목살 부위를 함께 주문하면 좋습니다.', ja: '皮付きオギョプサルは弾力が強め。柔らかめを好む方は肩ロース（モクサル）がおすすめです。' },
        { 'zh-TW': '單價較首爾一般烤肉略高，且清真／素食者無法食用。', en: 'Priced higher than mainland casual BBQ, and naturally unsuitable for halal/kosher/vegetarian diets.', ko: '일반 삼겹살보다 가격대가 높은 편이며 돼지고기 제한 식단에는 맞지 않습니다.', ja: 'ソウル一般の焼肉よりやや高めの価格帯で、豚肉制限がある方は利用できません。' }
      ]
    },
    restaurant: {
      name: '熟成度 濟州老衡總店（Sukseongdo Jeju Main Branch）',
      localName: '숙성도 노형본관',
      city: '濟州島 Jeju',
      address: '30 Jewon-gil, Jeju-si, Jeju-do (2–3F)',
      addressKo: '제주특별자치도 제주시 제원길 30',
      hours: '11:30 – 22:00（最後點餐約 21:10）',
      tip: '濟州島排隊指標名店，主打 720–960 小時低溫熟成帶骨黑豬肉，全程專人烤製並附明太子與蕨菜佐盤。強烈建議使用 CatchTable 提前抽號。',
      mapQuery: '숙성도 노형본관 30 Jewon-gil Jeju-si'
    },
    video: {
      videoId: 'FNs3OjCK95Q',
      title: "I Tried the World's Highest Rated Korean BBQ!!",
      channel: 'Mark Wiens',
      url: 'https://www.youtube.com/watch?v=FNs3OjCK95Q',
      sourceNote: '知名美食旅遊創作者 Mark Wiens 官方 YouTube 頻道實地探訪（含濟州島熟成度黒豬肉）'
    }
  }
};

export const DISH_DETAILS = {
  ...DISH_DETAILS_PART1,
  ...DISH_DETAILS_PART2
};
