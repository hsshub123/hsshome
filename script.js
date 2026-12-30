/* ==========================================================================
   냉장고 한눈에 (Fresh Fridge) — Vanilla JavaScript Application
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'fresh_fridge_ingredients_v1';
  const CATEGORIES = [
    '전체',
    '채소',
    '과일',
    '육류/생선',
    '유제품/달걀',
    '두부/가공',
    '빵/곡물',
    '양념/소스',
    '기타',
  ];

  const CATEGORY_EMOJI = {
    '채소': '🥬',
    '과일': '🍎',
    '육류/생선': '🥩',
    '유제품/달걀': '🥚',
    '두부/가공': '🧈',
    '빵/곡물': '🍞',
    '양념/소스': '🫙',
    '기타': '📦',
  };

  const INGREDIENT_EMOJI_MAP = {
    '우유': '🥛',
    '달걀': '🥚',
    '계란': '🥚',
    '두부': '🧊',
    '애호박': '🥒',
    '식빵': '🍞',
    '돼지고기': '🥩',
    '삼겹살': '🥩',
    '소고기': '🥩',
    '닭고기': '🍗',
    '김치': '🥬',
    '대파': '🧅',
    '양파': '🧅',
    '마늘': '🧄',
    '감자': '🥔',
    '된장': '🫙',
    '고추장': '🫙',
    '간장': '🫙',
    '참기름': '🫗',
    '버터': '🧈',
    '치즈': '🧀',
    '밥': '🍚',
    '사과': '🍎',
    '바나나': '🍌',
    '딸기': '🍓',
    '토마토': '🍅',
    '상추': '🥬',
  };

  const INGREDIENT_ALIASES = {
    '달걀': ['계란', '유정란', '특란', '대란'],
    '계란': ['달걀'],
    '대파': ['파', '쪽파'],
    '돼지고기': ['삼겹살', '목살', '앞다리살', '뒷다리살', '돈육'],
    '김치': ['배추김치', '묵은지', '신김치'],
    '식빵': ['토스트식빵', '우유식빵', '빵'],
    '밥': ['햇반', '공기밥', '찬밥', '현미밥', '백미밥'],
    '두부': ['부침두부', '찌개두부', '연두부'],
    '간장': ['진간장', '양조간장', '국간장'],
    '우유': ['저지방우유', '서울우유', '멸균우유'],
  };

  /* --------------------------------------------------------------------------
     Recipe Dataset (Local, Deterministic Matching)
     Uses local food photography in ./images/ plus illustrated fallbacks
     -------------------------------------------------------------------------- */
  const RECIPES = [
    {
      id: 'kimchi-stew',
      title: '돼지고기 김치찌개',
      description: '푹 익은 김치와 고소한 돼지고기, 부드러운 두부를 넣어 얼큰하게 끓인 든든한 한식 찌개예요.',
      cookingMinutes: 25,
      difficulty: '보통',
      servings: '2인분',
      image: './images/kimchi-stew.jpg',
      artTheme: 'warm-red',
      artEmoji: '🍲',
      artLabel: '얼큰 찌개',
      ingredients: [
        { name: '돼지고기', amount: '200g' },
        { name: '김치', amount: '1/4포기' },
        { name: '두부', amount: '1/2모' },
        { name: '대파', amount: '1/2대' },
      ],
      steps: [
        '돼지고기는 한입 크기로, 김치는 먹기 좋게 썰고 두부는 도톰하게 썰어 준비하세요.',
        '냄비를 중불로 달군 뒤 돼지고기를 먼저 볶아 노릇한 기름이 올라오게 합니다.',
        '김치를 넣고 3분 정도 함께 볶아 신맛을 날리고 깊은 감칠맛을 내세요.',
        '물 450ml를 붓고 센불에서 끓이다가 끓어오르면 중약불로 줄여 10분간 더 끓입니다.',
        '두부와 어슷 썬 대파를 올리고 3분간 한소끔 끓여 마무리하세요.',
      ],
    },
    {
      id: 'doenjang-soup',
      title: '두부 애호박 된장찌개',
      description: '구수한 된장 국물에 애호박의 달큰함과 두부의 담백함을 담은 집밥 필수 국물 요리예요.',
      cookingMinutes: 20,
      difficulty: '쉬움',
      servings: '2인분',
      image: './images/doenjang-soup.jpg',
      artTheme: 'amber',
      artEmoji: '🥣',
      artLabel: '구수한 국물',
      ingredients: [
        { name: '두부', amount: '1/2모' },
        { name: '애호박', amount: '1/2개' },
        { name: '된장', amount: '1.5큰술' },
        { name: '대파', amount: '1/2대' },
      ],
      steps: [
        '애호박은 반달 모양으로, 두부는 한입 크기의 네모 모양으로 썰어주세요.',
        '냄비에 물 450ml를 붓고 된장을 체에 곱게 풀어 끓여줍니다.',
        '국물이 끓기 시작하면 애호박을 먼저 넣고 5분 정도 중불에서 익혀주세요.',
        '두부를 넣고 3분간 더 끓여 맛이 부드럽게 배도록 합니다.',
        '송송 썬 대파를 넣어 가볍게 끓이면 구수한 된장찌개가 완성돼요.',
      ],
    },
    {
      id: 'egg-fried-rice',
      title: '계란 대파 볶음밥',
      description: '향긋한 대파 기름에 몽글몽글한 달걀과 밥을 고슬고슬하게 볶아내는 간편한 한 그릇 요리예요.',
      cookingMinutes: 15,
      difficulty: '쉬움',
      servings: '1인분',
      image: './images/egg-stirfry.jpg',
      artTheme: 'golden',
      artEmoji: '🍳',
      artLabel: '간편 볶음밥',
      ingredients: [
        { name: '밥', amount: '1공기' },
        { name: '달걀', amount: '2개' },
        { name: '대파', amount: '1/2대' },
      ],
      steps: [
        '대파는 잘게 송송 썰고, 달걀은 볼에 풀어 소금을 한 꼬집 넣어 섞어주세요.',
        '팬에 식용유를 두르고 약불에서 대파를 볶아 향긋한 파기름을 냅니다.',
        '파향이 올라오면 대파를 한쪽으로 밀고 달걀을 부어 반숙으로 스크램블하세요.',
        '밥을 넣고 주걱으로 눌러가며 달걀, 대파와 골고루 섞이도록 센불에서 볶아줍니다.',
        '부족한 간을 맞추고 불을 끈 뒤 그릇에 예쁘게 담아내면 완성이에요.',
      ],
    },
    {
      id: 'french-toast',
      title: '프렌치 토스트',
      description: '달걀과 우유에 촉촉하게 적신 식빵을 버터에 노릇하게 구워낸 달콤하고 부드러운 브런치예요.',
      cookingMinutes: 15,
      difficulty: '쉬움',
      servings: '2인분',
      image: './images/french-toast.jpg',
      artTheme: 'golden',
      artEmoji: '🍞',
      artLabel: '부드러운 브런치',
      ingredients: [
        { name: '식빵', amount: '2장' },
        { name: '달걀', amount: '2개' },
        { name: '우유', amount: '100ml' },
        { name: '버터', amount: '1큰술' },
      ],
      steps: [
        '넓은 접시에 달걀 2개와 우유 100ml를 넣고 잘 섞어 달걀물을 만드세요.',
        '식빵을 달걀물에 앞뒤로 충분히 적셔 속까지 촉촉하게 흡수시킵니다.',
        '약불로 달군 팬에 버터를 녹이고 식빵을 올려 천천히 구워주세요.',
        '바닥면이 노릇한 황금빛이 되면 뒤집어 반대쪽도 같은 색으로 굽습니다.',
        '접시에 담고 남은 버터 한 조각을 올려 따뜻할 때 즐기세요.',
      ],
    },
    {
      id: 'tofu-kimchi',
      title: '두부 김치 볶음',
      description: '고소하게 데친 두부 옆에 매콤달콤하게 볶은 김치와 돼지고기를 곁들이는 인기 반찬이에요.',
      cookingMinutes: 18,
      difficulty: '쉬움',
      servings: '2인분',
      image: '',
      artTheme: 'warm-red',
      artEmoji: '🍱',
      artLabel: '든든한 반찬',
      ingredients: [
        { name: '두부', amount: '1모' },
        { name: '김치', amount: '1/4포기' },
        { name: '돼지고기', amount: '150g' },
        { name: '양파', amount: '1/2개' },
        { name: '대파', amount: '1/2대' },
      ],
      steps: [
        '양파는 채 썰고 대파는 어슷 썰며 돼지고기와 김치는 한입 크기로 준비하세요.',
        '두부는 끓는 물에 2분간 살짝 데친 뒤 먹기 좋게 도톰하게 썰어 접시에 둘러 담습니다.',
        '팬에 돼지고기를 먼저 볶다가 겉면이 익으면 김치와 양파를 넣어 볶아주세요.',
        '약불에서 5분 정도 볶아 양파가 부드러워지면 대파를 넣어 한 번 더 뒤적입니다.',
        '접시 가운데에 볶음 김치를 푸짐하게 담아 따뜻하게 드세요.',
      ],
    },
    {
      id: 'soy-egg-rice',
      title: '간장 계란 덮밥',
      description: '바쁜 날 10분 만에 뚝딱 만드는 고소한 참기름과 간장 풍미의 클래식 한 그릇 덮밥이에요.',
      cookingMinutes: 10,
      difficulty: '쉬움',
      servings: '1인분',
      image: '',
      artTheme: 'amber',
      artEmoji: '🍚',
      artLabel: '10분 한 그릇',
      ingredients: [
        { name: '밥', amount: '1공기' },
        { name: '달걀', amount: '1개' },
        { name: '간장', amount: '1큰술' },
        { name: '참기름', amount: '1/2큰술' },
      ],
      steps: [
        '따뜻한 밥 1공기를 그릇에 넉넉히 담아 준비해 주세요.',
        '팬에 기름을 살짝 두르고 노른자가 촉촉한 반숙 계란프라이를 부칩니다.',
        '밥 위에 계란프라이를 올리고 간장 1큰술을 가장자리로 둘러 뿌려주세요.',
        '참기름 반 큰술을 더해 고소한 향을 살리면 간단히 완성돼요.',
      ],
    },
    {
      id: 'potato-zucchini',
      title: '감자 애호박 볶음',
      description: '담백한 감자와 부드러운 애호박을 달큰한 양파와 함께 볶아낸 깔끔한 밑반찬이에요.',
      cookingMinutes: 15,
      difficulty: '쉬움',
      servings: '2인분',
      image: '',
      artTheme: 'sage',
      artEmoji: '🥔',
      artLabel: '담백한 반찬',
      ingredients: [
        { name: '감자', amount: '1개' },
        { name: '애호박', amount: '1/2개' },
        { name: '양파', amount: '1/2개' },
        { name: '대파', amount: '1/3대' },
      ],
      steps: [
        '감자, 애호박, 양파는 비슷한 두께로 채 썰고 대파는 송송 썰어주세요.',
        '감자는 찬물에 가볍게 헹궈 전분을 뺀 뒤 물기를 제거합니다.',
        '중불 팬에 식용유를 두르고 감자와 양파를 먼저 3분간 볶아주세요.',
        '애호박과 대파를 넣고 소금으로 간을 맞춘 뒤 숨이 살짝 죽을 때까지 볶으면 완성입니다.',
      ],
    },
    {
      id: 'doenjang-pork',
      title: '돼지고기 된장 구이',
      description: '된장 양념에 재운 돼지고기를 마늘, 양파와 노릇하게 구워 상추에 싸 먹는 별미예요.',
      cookingMinutes: 20,
      difficulty: '보통',
      servings: '2인분',
      image: '',
      artTheme: 'sage',
      artEmoji: '🥬',
      artLabel: '고소한 쌈 요리',
      ingredients: [
        { name: '돼지고기', amount: '250g' },
        { name: '된장', amount: '1큰술' },
        { name: '마늘', amount: '4쪽' },
        { name: '양파', amount: '1/2개' },
        { name: '상추', amount: '8장' },
      ],
      steps: [
        '마늘은 편으로 썰고 양파는 굵게 채 썰며 상추는 깨끗이 씻어 물기를 털어두세요.',
        '돼지고기에 된장 1큰술과 다진 마늘 일부를 넣어 고루 버무린 뒤 10분간 재웁니다.',
        '중약불 팬에 고기를 올려 타지 않게 앞뒤로 노릇노릇하게 구워주세요.',
        '고기가 반쯤 익으면 편 마늘과 양파를 넣어 함께 볶아 향을 입힙니다.',
        '상추에 구운 고기와 양파를 올려 쌈으로 맛있게 즐기세요.',
      ],
    },
  ];

  /* --------------------------------------------------------------------------
     State
     -------------------------------------------------------------------------- */
  const state = {
    ingredients: [],
    currentScreen: 'home',
    history: [],
    selectedCategory: '전체',
    selectedStatus: 'all', // all | expired | soon | fresh
    selectedRecipeId: null,
    checkedSteps: {}, // { [recipeId]: Set<number> }
    pendingDeleteId: null,
    lastDeleted: null,
    toastTimer: null,
  };

  /* --------------------------------------------------------------------------
     DOM References
     -------------------------------------------------------------------------- */
  const el = {
    screens: {
      home: document.getElementById('screen-home'),
      fridge: document.getElementById('screen-fridge'),
      add: document.getElementById('screen-add'),
      recipes: document.getElementById('screen-recipes'),
      'recipe-detail': document.getElementById('screen-recipe-detail'),
    },
    bottomNav: document.getElementById('bottomNav'),
    navItems: document.querySelectorAll('.nav-item'),

    // S01 Home
    todayDateText: document.getElementById('todayDateText'),
    greetingTitle: document.getElementById('greetingTitle'),
    greetingDesc: document.getElementById('greetingDesc'),
    statTotal: document.getElementById('statTotal'),
    statSoon: document.getElementById('statSoon'),
    statExpired: document.getElementById('statExpired'),
    homeSoonBadge: document.getElementById('homeSoonBadge'),
    homeSoonList: document.getElementById('homeSoonList'),
    homeRecipeList: document.getElementById('homeRecipeList'),

    // S02 Fridge
    fridgeHeaderCount: document.getElementById('fridgeHeaderCount'),
    categoryFilterBar: document.getElementById('categoryFilterBar'),
    statusFilterBar: document.getElementById('statusFilterBar'),
    fridgeResultCount: document.getElementById('fridgeResultCount'),
    ingredientList: document.getElementById('ingredientList'),

    // S03 Form
    ingredientForm: document.getElementById('ingredientForm'),
    ingredientFormTitle: document.getElementById('ingredientFormTitle'),
    editingId: document.getElementById('editingId'),
    ingredientName: document.getElementById('ingredientName'),
    ingredientCategory: document.getElementById('ingredientCategory'),
    ingredientQuantity: document.getElementById('ingredientQuantity'),
    ingredientExpiry: document.getElementById('ingredientExpiry'),
    expiryPreview: document.getElementById('expiryPreview'),
    saveIngredientBtn: document.getElementById('saveIngredientBtn'),
    deleteInFormBtn: document.getElementById('deleteInFormBtn'),
    errorName: document.getElementById('errorName'),
    errorCategory: document.getElementById('errorCategory'),
    errorQuantity: document.getElementById('errorQuantity'),
    errorExpiry: document.getElementById('errorExpiry'),
    errorStorage: document.getElementById('errorStorage'),

    // S04 Recipes
    recipeHeaderCount: document.getElementById('recipeHeaderCount'),
    recipeBannerTitle: document.getElementById('recipeBannerTitle'),
    recipeBannerDesc: document.getElementById('recipeBannerDesc'),
    recipesReadyCount: document.getElementById('recipesReadyCount'),
    recipesReadyList: document.getElementById('recipesReadyList'),
    recipesMoreCount: document.getElementById('recipesMoreCount'),
    recipesMoreList: document.getElementById('recipesMoreList'),

    // S05 Detail
    recipeDetailContent: document.getElementById('recipeDetailContent'),

    // Modal & Toast
    confirmModal: document.getElementById('confirmModal'),
    confirmModalTitle: document.getElementById('confirmModalTitle'),
    confirmModalDesc: document.getElementById('confirmModalDesc'),
    confirmCancelBtn: document.getElementById('confirmCancelBtn'),
    confirmDeleteBtn: document.getElementById('confirmDeleteBtn'),
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toastMessage'),
    toastUndoBtn: document.getElementById('toastUndoBtn'),
  };

  /* --------------------------------------------------------------------------
     Utility Helpers
     -------------------------------------------------------------------------- */
  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getTodayLocal() {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  function toISODate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function addDaysFromToday(offsetDays) {
    const base = getTodayLocal();
    base.setDate(base.getDate() + offsetDays);
    return toISODate(base);
  }

  function parseLocalDate(isoStr) {
    if (!isoStr || typeof isoStr !== 'string') return null;
    const parts = isoStr.split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function getDiffDays(isoStr) {
    const target = parseLocalDate(isoStr);
    if (!target) return 0;
    const today = getTodayLocal();
    const MS_PER_DAY = 86400000;
    return Math.round((target.getTime() - today.getTime()) / MS_PER_DAY);
  }

  function formatDisplayDate(isoStr) {
    const date = parseLocalDate(isoStr);
    if (!date) return isoStr;
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}.${m}.${d}`;
  }

  function formatTodayKorean() {
    const now = new Date();
    const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
    return `${now.getFullYear()}년 ${now.getMonth() + 1}월 ${now.getDate()}일 (${weekdays[now.getDay()]})`;
  }

  function getIngredientStatusInfo(isoStr) {
    const days = getDiffDays(isoStr);
    if (days < 0) {
      return {
        days,
        status: 'expired',
        statusLabel: '만료',
        ddayText: `D+${Math.abs(days)}`,
        longText: `만료 (${Math.abs(days)}일 지남)`,
      };
    }
    if (days <= 3) {
      return {
        days,
        status: 'soon',
        statusLabel: '임박',
        ddayText: days === 0 ? 'D-DAY' : `D-${days}`,
        longText: days === 0 ? '오늘까지 (D-DAY)' : `임박 (D-${days})`,
      };
    }
    return {
      days,
      status: 'fresh',
      statusLabel: '신선',
      ddayText: `D-${days}`,
      longText: `신선 (D-${days})`,
    };
  }

  function getIngredientEmoji(name, category) {
    const trimmed = (name || '').trim();
    if (INGREDIENT_EMOJI_MAP[trimmed]) return INGREDIENT_EMOJI_MAP[trimmed];
    for (const [key, emoji] of Object.entries(INGREDIENT_EMOJI_MAP)) {
      if (trimmed.includes(key)) return emoji;
    }
    return CATEGORY_EMOJI[category] || '🥗';
  }

  function generateId() {
    return `ing_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function normalizeText(value) {
    return String(value || '')
      .toLowerCase()
      .replace(/\s+/g, '');
  }

  function isIngredientMatch(userName, requiredName) {
    const u = normalizeText(userName);
    const r = normalizeText(requiredName);
    if (!u || !r) return false;
    if (u === r) return true;
    if (u.includes(r) || r.includes(u)) return true;

    const aliases = INGREDIENT_ALIASES[requiredName] || [];
    return aliases.some((alias) => {
      const a = normalizeText(alias);
      return u === a || u.includes(a);
    });
  }

  /* --------------------------------------------------------------------------
     Sample Data & localStorage Persistence
     -------------------------------------------------------------------------- */
  function createSampleIngredients() {
    return [
      {
        id: 'sample_milk',
        name: '우유',
        category: '유제품/달걀',
        quantity: '200ml',
        expiryDate: addDaysFromToday(-2),
        storage: '냉장',
      },
      {
        id: 'sample_tofu',
        name: '두부',
        category: '두부/가공',
        quantity: '1모',
        expiryDate: addDaysFromToday(1),
        storage: '냉장',
      },
      {
        id: 'sample_bread',
        name: '식빵',
        category: '빵/곡물',
        quantity: '4장',
        expiryDate: addDaysFromToday(1),
        storage: '실온',
      },
      {
        id: 'sample_zucchini',
        name: '애호박',
        category: '채소',
        quantity: '1/2개',
        expiryDate: addDaysFromToday(2),
        storage: '냉장',
      },
      {
        id: 'sample_pork',
        name: '돼지고기',
        category: '육류/생선',
        quantity: '300g',
        expiryDate: addDaysFromToday(3),
        storage: '냉장',
      },
      {
        id: 'sample_scallion',
        name: '대파',
        category: '채소',
        quantity: '2대',
        expiryDate: addDaysFromToday(6),
        storage: '냉장',
      },
      {
        id: 'sample_egg',
        name: '달걀',
        category: '유제품/달걀',
        quantity: '6개',
        expiryDate: addDaysFromToday(10),
        storage: '냉장',
      },
      {
        id: 'sample_kimchi',
        name: '김치',
        category: '두부/가공',
        quantity: '1/2포기',
        expiryDate: addDaysFromToday(14),
        storage: '냉장',
      },
      {
        id: 'sample_rice',
        name: '밥',
        category: '빵/곡물',
        quantity: '2공기',
        expiryDate: addDaysFromToday(20),
        storage: '냉동',
      },
      {
        id: 'sample_butter',
        name: '버터',
        category: '유제품/달걀',
        quantity: '100g',
        expiryDate: addDaysFromToday(30),
        storage: '냉장',
      },
      {
        id: 'sample_doenjang',
        name: '된장',
        category: '양념/소스',
        quantity: '1통',
        expiryDate: addDaysFromToday(90),
        storage: '냉장',
      },
    ];
  }

  function loadIngredients() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw === null) {
        const samples = createSampleIngredients();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(samples));
        return samples;
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (item) => item && item.id && item.name && item.expiryDate
      );
    } catch (_err) {
      return createSampleIngredients();
    }
  }

  function saveIngredients() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.ingredients));
    } catch (_err) {
      showToast('저장 공간을 사용할 수 없어요.');
    }
  }

  function getSortedIngredients(list) {
    return [...list].sort((a, b) => {
      const diffA = getDiffDays(a.expiryDate);
      const diffB = getDiffDays(b.expiryDate);
      if (diffA !== diffB) return diffA - diffB;
      return a.name.localeCompare(b.name, 'ko');
    });
  }

  /* --------------------------------------------------------------------------
     Deterministic Recipe Recommendation Engine
     -------------------------------------------------------------------------- */
  function analyzeRecipes() {
    const sortedStock = getSortedIngredients(state.ingredients);

    const evaluated = RECIPES.map((recipe) => {
      const available = [];
      const missing = [];
      let expiringUsedCount = 0;
      let expiredBlockedCount = 0;

      recipe.ingredients.forEach((req) => {
        // Find all matching items in fridge, preferring non-expired items sorted by soonest expiry
        const matches = sortedStock.filter((item) => isIngredientMatch(item.name, req.name));
        const usableMatch = matches.find((item) => getDiffDays(item.expiryDate) >= 0);
        const expiredMatch = !usableMatch ? matches.find((item) => getDiffDays(item.expiryDate) < 0) : null;

        if (usableMatch) {
          const info = getIngredientStatusInfo(usableMatch.expiryDate);
          if (info.status === 'soon') expiringUsedCount += 1;
          available.push({
            ...req,
            matchedName: usableMatch.name,
            quantityOwned: usableMatch.quantity,
            status: info.status,
            ddayText: info.ddayText,
          });
        } else {
          if (expiredMatch) expiredBlockedCount += 1;
          missing.push({
            ...req,
            expiredItem: expiredMatch
              ? {
                  name: expiredMatch.name,
                  ddayText: getIngredientStatusInfo(expiredMatch.expiryDate).ddayText,
                }
              : null,
          });
        }
      });

      const totalCount = recipe.ingredients.length;
      const matchCount = available.length;
      const matchRatio = totalCount > 0 ? matchCount / totalCount : 0;

      return {
        ...recipe,
        available,
        missing,
        totalCount,
        matchCount,
        matchRatio,
        expiringUsedCount,
        expiredBlockedCount,
        isReady: missing.length === 0,
      };
    });

    const ready = evaluated
      .filter((r) => r.isReady)
      .sort((a, b) => {
        if (b.expiringUsedCount !== a.expiringUsedCount) {
          return b.expiringUsedCount - a.expiringUsedCount;
        }
        if (a.cookingMinutes !== b.cookingMinutes) {
          return a.cookingMinutes - b.cookingMinutes;
        }
        return a.id.localeCompare(b.id);
      });

    const needMore = evaluated
      .filter((r) => !r.isReady)
      .sort((a, b) => {
        if (b.matchRatio !== a.matchRatio) return b.matchRatio - a.matchRatio;
        if (b.expiringUsedCount !== a.expiringUsedCount) {
          return b.expiringUsedCount - a.expiringUsedCount;
        }
        if (a.missing.length !== b.missing.length) return a.missing.length - b.missing.length;
        if (a.cookingMinutes !== b.cookingMinutes) return a.cookingMinutes - b.cookingMinutes;
        return a.id.localeCompare(b.id);
      });

    return { ready, needMore, all: [...ready, ...needMore] };
  }

  /* --------------------------------------------------------------------------
     Media Rendering Helper
     -------------------------------------------------------------------------- */
  function renderRecipeMedia(recipe) {
    if (recipe.image) {
      return `
        <div class="recipe-media">
          <img src="${escapeHtml(recipe.image)}" alt="${escapeHtml(recipe.title)}" loading="lazy" />
        </div>
      `;
    }
    return `
      <div class="recipe-media">
        <div class="recipe-art recipe-art--${escapeHtml(recipe.artTheme || 'sage')}" aria-hidden="true">
          <span class="recipe-art-emoji">${recipe.artEmoji || '🍽️'}</span>
          <span class="recipe-art-label">${escapeHtml(recipe.artLabel || '집밥 레시피')}</span>
        </div>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     Navigation & Routing
     -------------------------------------------------------------------------- */
  function navigateTo(screenName, options = {}) {
    const { pushHistory = true, replaceHistory = false } = options;

    if (!el.screens[screenName]) return;

    if (pushHistory && state.currentScreen !== screenName && !replaceHistory) {
      state.history.push(state.currentScreen);
    }

    state.currentScreen = screenName;

    Object.entries(el.screens).forEach(([name, node]) => {
      node.classList.toggle('is-active', name === screenName);
    });

    const isSubScreen = screenName === 'add' || screenName === 'recipe-detail';
    el.bottomNav.classList.toggle('is-hidden', isSubScreen);
    el.toast.classList.toggle('is-sub-offset', isSubScreen);

    el.navItems.forEach((btn) => {
      const active = btn.dataset.nav === screenName;
      btn.classList.toggle('is-active', active);
      if (active) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    if (screenName === 'home') renderHome();
    if (screenName === 'fridge') renderFridge();
    if (screenName === 'recipes') renderRecipes();
    if (screenName === 'recipe-detail') renderRecipeDetail();

    window.scrollTo(0, 0);
  }

  function goBack() {
    const prev = state.history.pop();
    if (prev && el.screens[prev]) {
      navigateTo(prev, { pushHistory: false });
    } else {
      navigateTo('home', { pushHistory: false });
    }
  }

  /* --------------------------------------------------------------------------
     S01. Home Dashboard Renderer
     -------------------------------------------------------------------------- */
  function getGreetingByHour() {
    const hour = new Date().getHours();
    if (hour < 11) return '좋은 아침이에요!';
    if (hour < 15) return '맛있는 점심 드셨나요?';
    if (hour < 18) return '여유로운 오후예요!';
    return '편안한 저녁이에요!';
  }

  function renderHome() {
    const sorted = getSortedIngredients(state.ingredients);
    const soonItems = sorted.filter((i) => getIngredientStatusInfo(i.expiryDate).status === 'soon');
    const expiredItems = sorted.filter((i) => getIngredientStatusInfo(i.expiryDate).status === 'expired');

    el.todayDateText.textContent = formatTodayKorean();
    el.greetingTitle.textContent = getGreetingByHour();

    if (expiredItems.length > 0) {
      el.greetingDesc.textContent = `만료된 식재료 ${expiredItems.length}개와 임박한 식재료 ${soonItems.length}개를 확인해 보세요.`;
    } else if (soonItems.length > 0) {
      el.greetingDesc.textContent = `3일 내 소비해야 할 식재료가 ${soonItems.length}개 있어요. 먼저 활용해 보세요!`;
    } else if (sorted.length > 0) {
      el.greetingDesc.textContent = '모든 식재료가 신선하게 잘 관리되고 있어요!';
    } else {
      el.greetingDesc.textContent = '냉장고 식재료를 등록하면 소비기한과 레시피를 한눈에 알려드려요.';
    }

    el.statTotal.textContent = String(sorted.length);
    el.statSoon.textContent = String(soonItems.length);
    el.statExpired.textContent = String(expiredItems.length);

    el.statSoon.closest('.stat-card').classList.toggle('has-alert', soonItems.length > 0);
    el.statExpired.closest('.stat-card').classList.toggle('has-alert', expiredItems.length > 0);

    // Urgent items preview (expired first, then soon, up to 4 cards)
    const urgentItems = [...expiredItems, ...soonItems].slice(0, 4);
    el.homeSoonBadge.textContent = String(expiredItems.length + soonItems.length);

    if (urgentItems.length === 0) {
      el.homeSoonList.classList.add('is-empty');
      el.homeSoonList.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-emoji">✨</div>
          <p class="empty-state-title">임박하거나 만료된 식재료가 없어요</p>
          <p class="empty-state-desc">아주 잘 관리하고 계시네요! 새 식재료를 등록해 보세요.</p>
        </div>
      `;
    } else {
      el.homeSoonList.classList.remove('is-empty');
      el.homeSoonList.innerHTML = urgentItems
        .map((item) => {
          const info = getIngredientStatusInfo(item.expiryDate);
          const emoji = getIngredientEmoji(item.name, item.category);
          return `
            <button type="button" class="soon-card soon-card--${info.status}" data-edit-id="${escapeHtml(item.id)}">
              <div class="soon-card-top">
                <span class="soon-emoji" aria-hidden="true">${emoji}</span>
                <span class="dday-badge dday-badge--${info.status}">${escapeHtml(info.ddayText)}</span>
              </div>
              <div>
                <p class="soon-card-name">${escapeHtml(item.name)}</p>
                <p class="soon-card-meta">${escapeHtml(item.storage)} · ${escapeHtml(item.quantity)}</p>
              </div>
            </button>
          `;
        })
        .join('');
    }

    // Recipe preview (top 3 deterministic recommendations)
    const { all } = analyzeRecipes();
    const previewRecipes = all.slice(0, 3);

    el.homeRecipeList.innerHTML = previewRecipes
      .map((recipe) => {
        const badges = [];
        if (recipe.isReady) {
          badges.push(`<span class="mini-tag mini-tag--green">바로 가능</span>`);
        } else {
          badges.push(`<span class="mini-tag mini-tag--neutral">${recipe.matchCount}/${recipe.totalCount} 보유</span>`);
        }
        if (recipe.expiringUsedCount > 0) {
          badges.push(`<span class="mini-tag mini-tag--amber">임박 ${recipe.expiringUsedCount}개 활용</span>`);
        }

        const subLine = recipe.isReady
          ? `보유 재료: ${recipe.available.map((i) => i.name).join(', ')}`
          : `부족한 재료: ${recipe.missing.map((i) => i.name).join(', ')}`;

        return `
          <button type="button" class="home-recipe-card" data-recipe-id="${escapeHtml(recipe.id)}">
            <div class="home-recipe-thumb">
              ${renderRecipeMedia(recipe)}
            </div>
            <div class="home-recipe-info">
              <div class="home-recipe-badges">${badges.join('')}</div>
              <p class="home-recipe-title">${escapeHtml(recipe.title)}</p>
              <p class="home-recipe-meta">
                <span>⏱ ${recipe.cookingMinutes}분</span>
                <span>난이도 ${escapeHtml(recipe.difficulty)}</span>
              </p>
              <p class="home-recipe-sub">${escapeHtml(subLine)}</p>
            </div>
          </button>
        `;
      })
      .join('');
  }

  /* --------------------------------------------------------------------------
     S02. My Refrigerator Renderer
     -------------------------------------------------------------------------- */
  function renderCategoryFilters() {
    el.categoryFilterBar.innerHTML = CATEGORIES.map((cat) => {
      const isActive = state.selectedCategory === cat;
      return `
        <button
          type="button"
          role="tab"
          aria-selected="${isActive}"
          class="filter-chip ${isActive ? 'is-active' : ''}"
          data-category-filter="${escapeHtml(cat)}"
        >${escapeHtml(cat)}</button>
      `;
    }).join('');
  }

  function renderStatusFilters() {
    el.statusFilterBar.querySelectorAll('.status-pill').forEach((pill) => {
      pill.classList.toggle('is-active', pill.dataset.statusFilter === state.selectedStatus);
    });
  }

  function renderFridge() {
    renderCategoryFilters();
    renderStatusFilters();

    const sorted = getSortedIngredients(state.ingredients);
    el.fridgeHeaderCount.textContent = `${sorted.length}개`;

    const filtered = sorted.filter((item) => {
      const catMatch = state.selectedCategory === '전체' || item.category === state.selectedCategory;
      const info = getIngredientStatusInfo(item.expiryDate);
      const statusMatch = state.selectedStatus === 'all' || info.status === state.selectedStatus;
      return catMatch && statusMatch;
    });

    el.fridgeResultCount.textContent = `표시 중 ${filtered.length}개`;

    if (sorted.length === 0) {
      el.ingredientList.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-emoji">🧊</div>
          <p class="empty-state-title">냉장고가 아직 비어 있어요</p>
          <p class="empty-state-desc">식재료를 추가하고 소비기한 알림과 레시피 추천을 받아보세요.</p>
          <button type="button" class="empty-state-btn" data-action="go-add">+ 첫 식재료 등록하기</button>
        </div>
      `;
      return;
    }

    if (filtered.length === 0) {
      el.ingredientList.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-emoji">🔍</div>
          <p class="empty-state-title">조건에 맞는 식재료가 없어요</p>
          <p class="empty-state-desc">다른 카테고리나 상태를 선택해 확인해 보세요.</p>
          <button type="button" class="empty-state-btn" data-action="clear-filters">전체 식재료 보기</button>
        </div>
      `;
      return;
    }

    el.ingredientList.innerHTML = filtered
      .map((item) => {
        const info = getIngredientStatusInfo(item.expiryDate);
        const emoji = getIngredientEmoji(item.name, item.category);
        return `
          <article class="ingredient-card ingredient-card--${info.status}">
            <div class="ingredient-main">
              <div class="ingredient-icon" aria-hidden="true">${emoji}</div>
              <div class="ingredient-info">
                <div class="ingredient-title-row">
                  <h2 class="ingredient-name">${escapeHtml(item.name)}</h2>
                  <span class="dday-badge dday-badge--${info.status}">${escapeHtml(info.ddayText)}</span>
                </div>
                <div class="ingredient-meta-row">
                  <span>${escapeHtml(item.category)}</span>
                  <span class="meta-sep">·</span>
                  <span>${escapeHtml(item.quantity)}</span>
                  <span class="meta-sep">·</span>
                  <span>${escapeHtml(item.storage)}</span>
                  <span class="status-tag status-tag--${info.status}">${escapeHtml(info.statusLabel)}</span>
                </div>
              </div>
            </div>
            <div class="ingredient-footer">
              <div class="ingredient-date-info">
                <span>소비기한 ${escapeHtml(formatDisplayDate(item.expiryDate))}</span>
              </div>
              <div class="ingredient-actions">
                <button type="button" class="card-action-btn" data-edit-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(item.name)} 수정">수정</button>
                <button type="button" class="card-action-btn card-action-btn--delete" data-delete-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(item.name)} 삭제">삭제</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* --------------------------------------------------------------------------
     S03. Add / Edit Ingredient Form
     -------------------------------------------------------------------------- */
  function clearFormErrors() {
    [el.errorName, el.errorCategory, el.errorQuantity, el.errorExpiry, el.errorStorage].forEach(
      (node) => {
        node.textContent = '';
      }
    );
    [el.ingredientName, el.ingredientCategory, el.ingredientQuantity, el.ingredientExpiry].forEach(
      (input) => {
        input.classList.remove('is-invalid');
      }
    );
  }

  function updateExpiryPreview() {
    const val = el.ingredientExpiry.value;
    el.expiryPreview.className = 'dday-preview';
    if (!val) {
      el.expiryPreview.textContent = '날짜를 선택해주세요';
      return;
    }
    const info = getIngredientStatusInfo(val);
    el.expiryPreview.textContent = info.longText;
    el.expiryPreview.classList.add(`dday-preview--${info.status}`);
  }

  function openAddForm(prefill = null) {
    clearFormErrors();
    el.ingredientForm.reset();
    el.editingId.value = '';
    el.ingredientFormTitle.textContent = '식재료 등록';
    el.saveIngredientBtn.textContent = '저장하기';
    el.deleteInFormBtn.classList.add('is-hidden');

    // Default expiry date to 7 days from today for convenience
    el.ingredientExpiry.value = addDaysFromToday(7);

    if (prefill && prefill.name) {
      el.ingredientName.value = prefill.name;
      if (prefill.category) el.ingredientCategory.value = prefill.category;
      if (prefill.quantity) el.ingredientQuantity.value = prefill.quantity;
      if (prefill.storage) {
        const radio = el.ingredientForm.querySelector(
          `input[name="storageLocation"][value="${prefill.storage}"]`
        );
        if (radio) radio.checked = true;
      }
    }

    updateExpiryPreview();
    navigateTo('add');
  }

  function openEditForm(id) {
    const item = state.ingredients.find((entry) => entry.id === id);
    if (!item) return;

    clearFormErrors();
    el.editingId.value = item.id;
    el.ingredientFormTitle.textContent = '식재료 수정';
    el.saveIngredientBtn.textContent = '저장하기';
    el.deleteInFormBtn.classList.remove('is-hidden');

    el.ingredientName.value = item.name;
    el.ingredientCategory.value = item.category;
    el.ingredientQuantity.value = item.quantity;
    el.ingredientExpiry.value = item.expiryDate;

    const radio = el.ingredientForm.querySelector(
      `input[name="storageLocation"][value="${item.storage}"]`
    );
    if (radio) radio.checked = true;

    updateExpiryPreview();
    navigateTo('add');
  }

  function handleFormSubmit(event) {
    event.preventDefault();
    clearFormErrors();

    const name = el.ingredientName.value.trim();
    const category = el.ingredientCategory.value.trim();
    const quantity = el.ingredientQuantity.value.trim();
    const expiryDate = el.ingredientExpiry.value.trim();
    const storageInput = el.ingredientForm.querySelector('input[name="storageLocation"]:checked');
    const storage = storageInput ? storageInput.value : '';

    let isValid = true;
    let firstInvalid = null;

    if (!name) {
      el.errorName.textContent = '식재료 이름을 입력해 주세요.';
      el.ingredientName.classList.add('is-invalid');
      isValid = false;
      firstInvalid = firstInvalid || el.ingredientName;
    }

    if (!category) {
      el.errorCategory.textContent = '카테고리를 선택해 주세요.';
      el.ingredientCategory.classList.add('is-invalid');
      isValid = false;
      firstInvalid = firstInvalid || el.ingredientCategory;
    }

    if (!quantity) {
      el.errorQuantity.textContent = '수량을 입력해 주세요. (예: 1모, 300g)';
      el.ingredientQuantity.classList.add('is-invalid');
      isValid = false;
      firstInvalid = firstInvalid || el.ingredientQuantity;
    }

    if (!expiryDate || !parseLocalDate(expiryDate)) {
      el.errorExpiry.textContent = '소비기한 날짜를 선택해 주세요.';
      el.ingredientExpiry.classList.add('is-invalid');
      isValid = false;
      firstInvalid = firstInvalid || el.ingredientExpiry;
    }

    if (!storage) {
      el.errorStorage.textContent = '보관 위치를 선택해 주세요.';
      isValid = false;
    }

    if (!isValid) {
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const editingId = el.editingId.value;
    if (editingId) {
      const idx = state.ingredients.findIndex((item) => item.id === editingId);
      if (idx !== -1) {
        state.ingredients[idx] = {
          ...state.ingredients[idx],
          name,
          category,
          quantity,
          expiryDate,
          storage,
        };
      }
      saveIngredients();
      state.selectedCategory = '전체';
      state.selectedStatus = 'all';
      state.history = ['home'];
      navigateTo('fridge', { pushHistory: false });
      showToast(`'${name}' 정보를 수정했어요.`);
    } else {
      state.ingredients.push({
        id: generateId(),
        name,
        category,
        quantity,
        expiryDate,
        storage,
      });
      saveIngredients();
      state.selectedCategory = '전체';
      state.selectedStatus = 'all';
      state.history = ['home'];
      navigateTo('fridge', { pushHistory: false });
      showToast(`'${name}'을(를) 냉장고에 등록했어요!`);
    }
  }

  /* --------------------------------------------------------------------------
     S04. Recipe Recommendations Renderer
     -------------------------------------------------------------------------- */
  function buildRecipeCardHtml(recipe) {
    const statusPill = recipe.isReady
      ? `<span class="overlay-pill overlay-pill--ready">바로 가능</span>`
      : `<span class="overlay-pill">${recipe.matchCount}/${recipe.totalCount} 재료 보유</span>`;

    const soonPill =
      recipe.expiringUsedCount > 0
        ? `<span class="overlay-pill overlay-pill--soon">임박 ${recipe.expiringUsedCount}개 활용</span>`
        : '';

    const haveChips = recipe.available
      .map((item) => {
        const cls = item.status === 'soon' ? 'ing-chip ing-chip--soon' : 'ing-chip ing-chip--have';
        const suffix = item.status === 'soon' ? ` (${item.ddayText})` : '';
        return `<span class="${cls}">✓ ${escapeHtml(item.name)}${escapeHtml(suffix)}</span>`;
      })
      .join('');

    const missingChips = recipe.missing
      .map((item) => {
        if (item.expiredItem) {
          return `<span class="ing-chip ing-chip--expired">! ${escapeHtml(item.name)} (만료)</span>`;
        }
        return `<span class="ing-chip ing-chip--missing">+ ${escapeHtml(item.name)}</span>`;
      })
      .join('');

    return `
      <button type="button" class="recipe-card" data-recipe-id="${escapeHtml(recipe.id)}">
        <div class="recipe-card-media">
          ${renderRecipeMedia(recipe)}
          <div class="recipe-overlay-badges">
            ${statusPill}
            ${soonPill}
          </div>
        </div>
        <div class="recipe-card-body">
          <div class="recipe-card-header">
            <div>
              <h3 class="recipe-card-title">${escapeHtml(recipe.title)}</h3>
              <div class="recipe-meta-row">
                <span class="meta-item">⏱ ${recipe.cookingMinutes}분</span>
                <span class="meta-item">난이도 ${escapeHtml(recipe.difficulty)}</span>
                <span class="meta-item">${escapeHtml(recipe.servings)}</span>
              </div>
            </div>
          </div>
          <div class="ingredient-chips-group">
            ${
              recipe.available.length > 0
                ? `<div class="chips-line">
                    <span class="chips-line-label">보유</span>
                    <div class="chips-wrap">${haveChips}</div>
                  </div>`
                : ''
            }
            ${
              recipe.missing.length > 0
                ? `<div class="chips-line">
                    <span class="chips-line-label">필요</span>
                    <div class="chips-wrap">${missingChips}</div>
                  </div>`
                : ''
            }
          </div>
        </div>
      </button>
    `;
  }

  function renderRecipes() {
    const { ready, needMore, all } = analyzeRecipes();
    const expiredCount = state.ingredients.filter(
      (item) => getIngredientStatusInfo(item.expiryDate).status === 'expired'
    ).length;

    el.recipeHeaderCount.textContent = `${all.length}개`;
    el.recipesReadyCount.textContent = String(ready.length);
    el.recipesMoreCount.textContent = String(needMore.length);

    if (ready.length > 0) {
      el.recipeBannerTitle.textContent = `지금 바로 만들 수 있는 레시피가 ${ready.length}개 있어요!`;
    } else {
      el.recipeBannerTitle.textContent = '조금만 재료를 더하면 멋진 요리를 만들 수 있어요';
    }

    el.recipeBannerDesc.textContent =
      expiredCount > 0
        ? `만료된 식재료 ${expiredCount}개는 안전한 추천을 위해 보유 재료에서 제외했어요.`
        : '임박한 식재료를 우선 활용할 수 있는 순서로 정렬했어요.';

    if (ready.length === 0) {
      el.recipesReadyList.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-emoji">🥗</div>
          <p class="empty-state-title">바로 만들 수 있는 레시피가 아직 없어요</p>
          <p class="empty-state-desc">식재료를 추가하면 보유 재료로 가능한 레시피가 자동으로 올라와요.</p>
          <button type="button" class="empty-state-btn" data-action="go-add">+ 식재료 등록하기</button>
        </div>
      `;
    } else {
      el.recipesReadyList.innerHTML = ready.map(buildRecipeCardHtml).join('');
    }

    if (needMore.length === 0) {
      el.recipesMoreList.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-emoji">🎉</div>
          <p class="empty-state-title">모든 레시피를 바로 만들 수 있어요!</p>
          <p class="empty-state-desc">냉장고 재료가 아주 알차게 채워져 있네요.</p>
        </div>
      `;
    } else {
      el.recipesMoreList.innerHTML = needMore.map(buildRecipeCardHtml).join('');
    }
  }

  /* --------------------------------------------------------------------------
     S05. Recipe Details Renderer
     -------------------------------------------------------------------------- */
  function openRecipeDetail(recipeId) {
    state.selectedRecipeId = recipeId;
    navigateTo('recipe-detail');
  }

  function renderRecipeDetail() {
    const { all } = analyzeRecipes();
    const recipe = all.find((r) => r.id === state.selectedRecipeId);
    if (!recipe) {
      el.recipeDetailContent.innerHTML = `
        <div class="detail-content" style="padding-top: 24px;">
          <div class="empty-state">
            <div class="empty-state-emoji">🍽️</div>
            <p class="empty-state-title">레시피를 찾을 수 없어요</p>
            <button type="button" class="empty-state-btn" data-action="go-recipes">레시피 목록으로</button>
          </div>
        </div>
      `;
      return;
    }

    const doneSet = state.checkedSteps[recipe.id] || new Set();
    const badges = [];
    if (recipe.isReady) {
      badges.push(`<span class="mini-tag mini-tag--green">지금 바로 가능</span>`);
    } else {
      badges.push(`<span class="mini-tag mini-tag--neutral">${recipe.matchCount}/${recipe.totalCount} 재료 보유</span>`);
    }
    if (recipe.expiringUsedCount > 0) {
      badges.push(`<span class="mini-tag mini-tag--amber">임박 재료 ${recipe.expiringUsedCount}개 활용</span>`);
    }

    const availableRows = recipe.available
      .map((item) => {
        const badgeClass = item.status === 'soon' ? 'dday-badge--soon' : 'dday-badge--fresh';
        return `
          <li class="detail-ing-item detail-ing-item--have">
            <div class="detail-ing-left">
              <span class="detail-ing-dot detail-ing-dot--have" aria-hidden="true">✓</span>
              <span class="detail-ing-name">${escapeHtml(item.name)}</span>
              <span class="detail-ing-amount">${escapeHtml(item.amount)}</span>
            </div>
            <div class="detail-ing-right">
              <span class="dday-badge ${badgeClass}">${escapeHtml(item.ddayText)}</span>
            </div>
          </li>
        `;
      })
      .join('');

    const missingRows = recipe.missing
      .map((item) => {
        const isExpired = Boolean(item.expiredItem);
        return `
          <li class="detail-ing-item ${isExpired ? 'detail-ing-item--expired' : 'detail-ing-item--missing'}">
            <div class="detail-ing-left">
              <span class="detail-ing-dot ${isExpired ? 'detail-ing-dot--expired' : 'detail-ing-dot--missing'}" aria-hidden="true">${isExpired ? '!' : '+'}</span>
              <span class="detail-ing-name">${escapeHtml(item.name)}</span>
              <span class="detail-ing-amount">${escapeHtml(item.amount)}</span>
            </div>
            <div class="detail-ing-right">
              ${isExpired ? `<span class="dday-badge dday-badge--expired">만료</span>` : ''}
              <button type="button" class="quick-add-missing-btn" data-quick-add="${escapeHtml(item.name)}" data-quick-amount="${escapeHtml(item.amount)}">+ 등록</button>
            </div>
          </li>
        `;
      })
      .join('');

    const stepsHtml = recipe.steps
      .map((step, index) => {
        const done = doneSet.has(index);
        return `
          <li>
            <button type="button" class="step-item ${done ? 'is-done' : ''}" data-step-index="${index}">
              <span class="step-num">${done ? '✓' : index + 1}</span>
              <span class="step-text">${escapeHtml(step)}</span>
            </button>
          </li>
        `;
      })
      .join('');

    el.recipeDetailContent.innerHTML = `
      <div class="detail-hero">
        ${renderRecipeMedia(recipe)}
      </div>

      <div class="detail-content">
        <div class="detail-summary-card">
          <div class="detail-badges">${badges.join('')}</div>
          <h2 class="detail-title">${escapeHtml(recipe.title)}</h2>
          <p class="detail-desc">${escapeHtml(recipe.description)}</p>
          <div class="detail-meta-grid">
            <div class="detail-meta-box">
              <p class="detail-meta-label">조리 시간</p>
              <p class="detail-meta-val">${recipe.cookingMinutes}분</p>
            </div>
            <div class="detail-meta-box">
              <p class="detail-meta-label">난이도</p>
              <p class="detail-meta-val">${escapeHtml(recipe.difficulty)}</p>
            </div>
            <div class="detail-meta-box">
              <p class="detail-meta-label">기준 분량</p>
              <p class="detail-meta-val">${escapeHtml(recipe.servings)}</p>
            </div>
          </div>
        </div>

        <section class="detail-card" aria-label="필요 재료">
          <div class="detail-section-title">
            <span>필요 재료</span>
            <span class="mini-tag mini-tag--neutral">총 ${recipe.totalCount}가지</span>
          </div>

          ${
            recipe.available.length > 0
              ? `<div class="detail-sub-group">
                  <p class="detail-sub-heading">보유 중인 재료 (${recipe.available.length})</p>
                  <ul class="detail-ing-list">${availableRows}</ul>
                </div>`
              : ''
          }

          ${
            recipe.missing.length > 0
              ? `<div class="detail-sub-group">
                  <p class="detail-sub-heading">부족한 재료 (${recipe.missing.length})</p>
                  <ul class="detail-ing-list">${missingRows}</ul>
                </div>`
              : ''
          }
        </section>

        <section class="detail-card" aria-label="조리 순서">
          <div class="detail-section-title">
            <span>조리 순서</span>
            <span class="step-tip">단계를 눌러 완료 표시</span>
          </div>
          <ol class="steps-list">${stepsHtml}</ol>
        </section>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     Delete Confirmation Modal & Undo Toast
     -------------------------------------------------------------------------- */
  function openDeleteModal(id) {
    const item = state.ingredients.find((entry) => entry.id === id);
    if (!item) return;

    state.pendingDeleteId = id;
    el.confirmModalTitle.textContent = `'${item.name}'을(를) 삭제할까요?`;
    el.confirmModalDesc.textContent = '삭제하면 내 냉장고 목록과 레시피 추천 결과가 즉시 업데이트됩니다.';
    el.confirmModal.classList.remove('is-hidden');
    el.confirmCancelBtn.focus();
  }

  function closeDeleteModal() {
    state.pendingDeleteId = null;
    el.confirmModal.classList.add('is-hidden');
  }

  function confirmDelete() {
    if (!state.pendingDeleteId) return;
    const index = state.ingredients.findIndex((item) => item.id === state.pendingDeleteId);
    if (index === -1) {
      closeDeleteModal();
      return;
    }

    const [removed] = state.ingredients.splice(index, 1);
    state.lastDeleted = { item: removed, index };
    saveIngredients();
    closeDeleteModal();

    if (state.currentScreen === 'add') {
      state.history = ['home'];
      navigateTo('fridge', { pushHistory: false });
    } else if (state.currentScreen === 'fridge') {
      renderFridge();
    } else if (state.currentScreen === 'home') {
      renderHome();
    } else if (state.currentScreen === 'recipes') {
      renderRecipes();
    }

    showToast(`'${removed.name}'을(를) 삭제했어요.`, true);
  }

  function undoDelete() {
    if (!state.lastDeleted) return;
    const { item, index } = state.lastDeleted;
    const insertAt = Math.min(index, state.ingredients.length);
    state.ingredients.splice(insertAt, 0, item);
    state.lastDeleted = null;
    saveIngredients();
    hideToast();

    if (state.currentScreen === 'home') renderHome();
    if (state.currentScreen === 'fridge') renderFridge();
    if (state.currentScreen === 'recipes') renderRecipes();
    if (state.currentScreen === 'recipe-detail') renderRecipeDetail();

    showToast(`'${item.name}'을(를) 복원했어요.`);
  }

  function showToast(message, showUndo = false) {
    if (state.toastTimer) {
      clearTimeout(state.toastTimer);
    }
    el.toastMessage.textContent = message;
    el.toastUndoBtn.classList.toggle('is-hidden', !showUndo);
    el.toast.classList.remove('is-hidden');

    state.toastTimer = setTimeout(() => {
      hideToast();
    }, showUndo ? 4000 : 2400);
  }

  function hideToast() {
    el.toast.classList.add('is-hidden');
    if (state.toastTimer) {
      clearTimeout(state.toastTimer);
      state.toastTimer = null;
    }
  }

  /* --------------------------------------------------------------------------
     Category Guess for Quick-Add Missing Ingredient
     -------------------------------------------------------------------------- */
  function guessCategory(name) {
    const map = {
      '양파': '채소',
      '감자': '채소',
      '마늘': '채소',
      '상추': '채소',
      '대파': '채소',
      '애호박': '채소',
      '간장': '양념/소스',
      '참기름': '양념/소스',
      '된장': '양념/소스',
      '우유': '유제품/달걀',
      '달걀': '유제품/달걀',
      '버터': '유제품/달걀',
      '두부': '두부/가공',
      '김치': '두부/가공',
      '식빵': '빵/곡물',
      '밥': '빵/곡물',
      '돼지고기': '육류/생선',
    };
    return map[name] || '기타';
  }

  /* --------------------------------------------------------------------------
     Event Listeners
     -------------------------------------------------------------------------- */
  function bindEvents() {
    // Bottom Navigation
    el.navItems.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.nav;
        if (target === 'fridge') {
          // Keep current filters when switching via tab unless coming from home stat cards
        }
        state.history = [];
        navigateTo(target, { pushHistory: false });
      });
    });

    // Global delegated clicks inside app shell
    document.getElementById('appShell').addEventListener('click', (event) => {
      const actionBtn = event.target.closest('[data-action]');
      if (actionBtn) {
        const action = actionBtn.dataset.action;
        if (action === 'go-add') {
          openAddForm();
          return;
        }
        if (action === 'go-back') {
          goBack();
          return;
        }
        if (action === 'go-recipes') {
          navigateTo('recipes');
          return;
        }
        if (action === 'go-fridge') {
          navigateTo('fridge');
          return;
        }
        if (action === 'filter-fridge') {
          state.selectedCategory = '전체';
          state.selectedStatus = actionBtn.dataset.status || 'all';
          navigateTo('fridge');
          return;
        }
        if (action === 'clear-filters') {
          state.selectedCategory = '전체';
          state.selectedStatus = 'all';
          renderFridge();
          return;
        }
        if (action === 'reset-sample') {
          state.ingredients = createSampleIngredients();
          state.selectedCategory = '전체';
          state.selectedStatus = 'all';
          saveIngredients();
          renderFridge();
          showToast('예시 식재료를 다시 불러왔어요.');
          return;
        }
      }

      const categoryBtn = event.target.closest('[data-category-filter]');
      if (categoryBtn) {
        state.selectedCategory = categoryBtn.dataset.categoryFilter;
        renderFridge();
        return;
      }

      const statusBtn = event.target.closest('[data-status-filter]');
      if (statusBtn) {
        state.selectedStatus = statusBtn.dataset.statusFilter;
        renderFridge();
        return;
      }

      const editBtn = event.target.closest('[data-edit-id]');
      if (editBtn) {
        openEditForm(editBtn.dataset.editId);
        return;
      }

      const deleteBtn = event.target.closest('[data-delete-id]');
      if (deleteBtn) {
        openDeleteModal(deleteBtn.dataset.deleteId);
        return;
      }

      const recipeCard = event.target.closest('[data-recipe-id]');
      if (recipeCard) {
        openRecipeDetail(recipeCard.dataset.recipeId);
        return;
      }

      const quickPickBtn = event.target.closest('[data-quick-name]');
      if (quickPickBtn) {
        el.ingredientName.value = quickPickBtn.dataset.quickName;
        el.ingredientCategory.value = quickPickBtn.dataset.quickCat || '';
        el.ingredientQuantity.value = quickPickBtn.dataset.quickQty || '1개';
        const storage = quickPickBtn.dataset.quickStorage || '냉장';
        const radio = el.ingredientForm.querySelector(
          `input[name="storageLocation"][value="${storage}"]`
        );
        if (radio) radio.checked = true;
        const days = Number(quickPickBtn.dataset.quickDays || 7);
        el.ingredientExpiry.value = addDaysFromToday(days);
        clearFormErrors();
        updateExpiryPreview();
        return;
      }

      const dateChip = event.target.closest('[data-add-days]');
      if (dateChip) {
        const offset = Number(dateChip.dataset.addDays);
        el.ingredientExpiry.value = addDaysFromToday(offset);
        el.errorExpiry.textContent = '';
        el.ingredientExpiry.classList.remove('is-invalid');
        updateExpiryPreview();
        return;
      }

      const quickAddMissing = event.target.closest('[data-quick-add]');
      if (quickAddMissing) {
        const ingName = quickAddMissing.dataset.quickAdd;
        const ingAmount = quickAddMissing.dataset.quickAmount || '1개';
        openAddForm({
          name: ingName,
          category: guessCategory(ingName),
          quantity: ingAmount,
          storage: '냉장',
        });
        return;
      }

      const stepItem = event.target.closest('[data-step-index]');
      if (stepItem && state.selectedRecipeId) {
        const idx = Number(stepItem.dataset.stepIndex);
        if (!state.checkedSteps[state.selectedRecipeId]) {
          state.checkedSteps[state.selectedRecipeId] = new Set();
        }
        const set = state.checkedSteps[state.selectedRecipeId];
        if (set.has(idx)) {
          set.delete(idx);
          stepItem.classList.remove('is-done');
          stepItem.querySelector('.step-num').textContent = String(idx + 1);
        } else {
          set.add(idx);
          stepItem.classList.add('is-done');
          stepItem.querySelector('.step-num').textContent = '✓';
        }
      }
    });

    // Form submit & live feedback
    el.ingredientForm.addEventListener('submit', handleFormSubmit);
    el.ingredientExpiry.addEventListener('change', () => {
      el.errorExpiry.textContent = '';
      el.ingredientExpiry.classList.remove('is-invalid');
      updateExpiryPreview();
    });
    el.ingredientName.addEventListener('input', () => {
      if (el.ingredientName.value.trim()) {
        el.errorName.textContent = '';
        el.ingredientName.classList.remove('is-invalid');
      }
    });
    el.ingredientCategory.addEventListener('change', () => {
      if (el.ingredientCategory.value) {
        el.errorCategory.textContent = '';
        el.ingredientCategory.classList.remove('is-invalid');
      }
    });
    el.ingredientQuantity.addEventListener('input', () => {
      if (el.ingredientQuantity.value.trim()) {
        el.errorQuantity.textContent = '';
        el.ingredientQuantity.classList.remove('is-invalid');
      }
    });
    el.deleteInFormBtn.addEventListener('click', () => {
      if (el.editingId.value) {
        openDeleteModal(el.editingId.value);
      }
    });

    // Modal actions
    el.confirmCancelBtn.addEventListener('click', closeDeleteModal);
    el.confirmDeleteBtn.addEventListener('click', confirmDelete);
    el.confirmModal.addEventListener('click', (event) => {
      if (event.target === el.confirmModal) closeDeleteModal();
    });

    // Escape closes modal
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !el.confirmModal.classList.contains('is-hidden')) {
        closeDeleteModal();
      }
    });

    // Toast undo
    el.toastUndoBtn.addEventListener('click', undoDelete);
  }

  /* --------------------------------------------------------------------------
     Init
     -------------------------------------------------------------------------- */
  function init() {
    state.ingredients = loadIngredients();
    bindEvents();
    renderHome();
  }

  init();
})();
