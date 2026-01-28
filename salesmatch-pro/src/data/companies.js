export const companies = [
  {
    id: 1,
    name: "株式会社セールスフォワード",
    logo: "SF",
    industry: "SaaS",
    subIndustry: "営業支援ツール",
    founded: 2019,
    headquarters: "東京都渋谷区",
    ceo: "田中 誠一",
    capital: "3億円",
    mission: "営業の力で、日本の企業を元気にする",
    vision: "2030年までに日本のトップ営業支援プラットフォームになる",
    description: "中小企業向けの営業支援SaaSを提供。AIを活用した顧客分析機能と、シンプルなUIで急成長中。",
    employees: {
      current: 85,
      history: [
        { year: 2021, count: 25 },
        { year: 2022, count: 48 },
        { year: 2023, count: 65 },
        { year: 2024, count: 85 }
      ],
      sources: ["Wantedly", "LinkedIn", "コーポレートサイト"]
    },
    funding: {
      stage: "Series B",
      total: "15億円",
      rounds: [
        { date: "2020-06", amount: "5000万円", stage: "Seed", investors: ["エンジェル投資家"] },
        { date: "2021-09", amount: "3億円", stage: "Series A", investors: ["ABC Ventures", "DEF Capital"] },
        { date: "2023-03", amount: "12億円", stage: "Series B", investors: ["GHI Partners", "JKL Fund"] }
      ]
    },
    valuation: {
      estimated: "50億円",
      method: "PSR倍率法",
      lastUpdated: "2024-01",
      comparables: [
        { name: "類似A社", value: "45億円" },
        { name: "類似B社", value: "60億円" },
        { name: "業界平均", value: "40億円" }
      ]
    },
    financials: {
      revenue: [
        { year: 2022, amount: "2億円" },
        { year: 2023, amount: "5億円" },
        { year: 2024, amount: "10億円（予測）" }
      ],
      source: "官報決算公告",
      growthRate: "100%"
    },
    salesInfo: {
      positions: 5,
      salaryRange: "500-800万円",
      incentive: true,
      incentiveDetail: "達成率100%超過分の15%をインセンティブとして支給",
      avgAchievementRate: "120%",
      teamSize: "20名",
      structure: "インサイドセールス → フィールドセールス → カスタマーサクセス",
      products: ["SaaS"],
      targetCustomers: ["SMB", "Mid-Market"],
      salesCycle: "1-3ヶ月",
      evaluationSystem: "MBO + OKR"
    },
    cases: [
      {
        id: 1,
        client: "製造業A社",
        industry: "製造",
        size: "500名",
        result: "営業生産性150%向上",
        summary: "CRM導入により顧客管理を効率化"
      },
      {
        id: 2,
        client: "IT企業B社",
        industry: "IT",
        size: "100名",
        result: "商談化率30%向上",
        summary: "リードスコアリング機能の活用"
      },
      {
        id: 3,
        client: "小売C社",
        industry: "小売",
        size: "1000名",
        result: "売上20%増加",
        summary: "顧客データ分析による提案力強化"
      }
    ],
    culture: {
      workStyle: "ハイブリッド（週3日出社）",
      averageAge: 28,
      benefits: ["書籍購入補助", "リモートワーク手当", "ストックオプション"],
      atmosphere: "フラットな組織文化。チャレンジを推奨"
    },
    reviews: {
      overall: 4.2,
      categories: {
        quotaPressure: 3.5,
        productEase: 4.5,
        incentiveReturn: 4.0,
        workLifeBalance: 4.0,
        growthOpportunity: 4.5
      },
      positive: [
        "プロダクトの質が高く、売りやすい",
        "インセンティブ制度が明確",
        "若手でも大きな案件を任せてもらえる"
      ],
      negative: [
        "急成長中のため組織体制が追いついていない面も",
        "ドキュメント整備がまだ不十分"
      ]
    },
    matchScore: 87,
    tags: ["SaaS", "急成長", "Series B", "営業支援"]
  },
  {
    id: 2,
    name: "SaaSly株式会社",
    logo: "SL",
    industry: "SaaS",
    subIndustry: "人事管理",
    founded: 2018,
    headquarters: "東京都港区",
    ceo: "佐藤 恵子",
    capital: "5億円",
    mission: "人事をもっとシンプルに",
    vision: "すべての企業に最高の人事体験を届ける",
    description: "クラウド人事労務管理サービスを提供。使いやすいUIと充実したサポートで中小企業から大企業まで幅広く導入。",
    employees: {
      current: 150,
      history: [
        { year: 2021, count: 60 },
        { year: 2022, count: 90 },
        { year: 2023, count: 120 },
        { year: 2024, count: 150 }
      ],
      sources: ["LinkedIn", "会社四季報"]
    },
    funding: {
      stage: "Series C",
      total: "40億円",
      rounds: [
        { date: "2019-03", amount: "1億円", stage: "Seed", investors: ["XYZ Ventures"] },
        { date: "2020-06", amount: "5億円", stage: "Series A", investors: ["ABC Capital"] },
        { date: "2021-12", amount: "14億円", stage: "Series B", investors: ["DEF Partners"] },
        { date: "2023-06", amount: "20億円", stage: "Series C", investors: ["GHI Fund", "JKL Ventures"] }
      ]
    },
    valuation: {
      estimated: "120億円",
      method: "DCF法",
      lastUpdated: "2024-02",
      comparables: [
        { name: "類似D社", value: "100億円" },
        { name: "類似E社", value: "150億円" },
        { name: "業界平均", value: "80億円" }
      ]
    },
    financials: {
      revenue: [
        { year: 2022, amount: "8億円" },
        { year: 2023, amount: "15億円" },
        { year: 2024, amount: "25億円（予測）" }
      ],
      source: "官報決算公告",
      growthRate: "67%"
    },
    salesInfo: {
      positions: 8,
      salaryRange: "550-900万円",
      incentive: true,
      incentiveDetail: "四半期ごとの達成率に応じたボーナス",
      avgAchievementRate: "110%",
      teamSize: "35名",
      structure: "マーケティング → SDR → AE → CS",
      products: ["SaaS"],
      targetCustomers: ["SMB", "Mid-Market", "Enterprise"],
      salesCycle: "2-6ヶ月",
      evaluationSystem: "OKR"
    },
    cases: [
      {
        id: 1,
        client: "金融機関F社",
        industry: "金融",
        size: "2000名",
        result: "人事業務効率40%改善",
        summary: "給与計算・勤怠管理の自動化"
      },
      {
        id: 2,
        client: "スタートアップG社",
        industry: "IT",
        size: "50名",
        result: "管理工数70%削減",
        summary: "入退社手続きのデジタル化"
      }
    ],
    culture: {
      workStyle: "フルリモート可",
      averageAge: 31,
      benefits: ["フレックス制度", "育児休暇取得率100%", "副業OK"],
      atmosphere: "ダイバーシティを重視。ワークライフバランス良好"
    },
    reviews: {
      overall: 4.4,
      categories: {
        quotaPressure: 3.8,
        productEase: 4.3,
        incentiveReturn: 3.8,
        workLifeBalance: 4.8,
        growthOpportunity: 4.2
      },
      positive: [
        "ワークライフバランスが取りやすい",
        "プロダクトの評判が良く、導入企業からの紹介も多い",
        "研修制度が充実"
      ],
      negative: [
        "インセンティブは他社に比べてやや控えめ",
        "大企業向け営業は難易度が高い"
      ]
    },
    matchScore: 82,
    tags: ["SaaS", "HR Tech", "Series C", "フルリモート"]
  },
  {
    id: 3,
    name: "フィンテック・イノベーション株式会社",
    logo: "FI",
    industry: "Fintech",
    subIndustry: "決済サービス",
    founded: 2017,
    headquarters: "東京都千代田区",
    ceo: "山田 健太",
    capital: "10億円",
    mission: "お金の流れを、もっとスマートに",
    vision: "キャッシュレス社会のインフラを担う",
    description: "BtoB向け決済プラットフォームを提供。APIファーストな設計で、様々なサービスとの連携が容易。",
    employees: {
      current: 200,
      history: [
        { year: 2021, count: 80 },
        { year: 2022, count: 120 },
        { year: 2023, count: 160 },
        { year: 2024, count: 200 }
      ],
      sources: ["LinkedIn", "Wantedly", "IR資料"]
    },
    funding: {
      stage: "Series D",
      total: "80億円",
      rounds: [
        { date: "2018-01", amount: "3億円", stage: "Seed", investors: ["Fintech Fund"] },
        { date: "2019-06", amount: "10億円", stage: "Series A", investors: ["メガバンク系VC"] },
        { date: "2021-03", amount: "25億円", stage: "Series B", investors: ["海外VC"] },
        { date: "2022-09", amount: "42億円", stage: "Series C", investors: ["複数VC連合"] }
      ]
    },
    valuation: {
      estimated: "300億円",
      method: "DCF法 + 類似取引比較法",
      lastUpdated: "2024-01",
      comparables: [
        { name: "類似H社", value: "250億円" },
        { name: "類似I社", value: "400億円" },
        { name: "業界平均", value: "200億円" }
      ]
    },
    financials: {
      revenue: [
        { year: 2022, amount: "20億円" },
        { year: 2023, amount: "35億円" },
        { year: 2024, amount: "55億円（予測）" }
      ],
      source: "官報決算公告",
      growthRate: "57%"
    },
    salesInfo: {
      positions: 10,
      salaryRange: "600-1000万円",
      incentive: true,
      incentiveDetail: "年間達成率に応じた年俸増額 + ストックオプション",
      avgAchievementRate: "105%",
      teamSize: "45名",
      structure: "業界別チーム制（EC / SaaS / 小売）",
      products: ["SaaS", "API"],
      targetCustomers: ["Mid-Market", "Enterprise"],
      salesCycle: "3-9ヶ月",
      evaluationSystem: "MBO"
    },
    cases: [
      {
        id: 1,
        client: "ECプラットフォームJ社",
        industry: "EC",
        size: "300名",
        result: "決済手数料30%削減",
        summary: "複数決済手段の一元管理"
      },
      {
        id: 2,
        client: "サブスクサービスK社",
        industry: "IT",
        size: "80名",
        result: "継続率15%向上",
        summary: "柔軟な課金システムの導入"
      }
    ],
    culture: {
      workStyle: "ハイブリッド（週2日出社）",
      averageAge: 33,
      benefits: ["ストックオプション", "英語学習補助", "カンファレンス参加支援"],
      atmosphere: "エンジニアリング文化が強い。技術的な議論が活発"
    },
    reviews: {
      overall: 4.1,
      categories: {
        quotaPressure: 4.0,
        productEase: 3.8,
        incentiveReturn: 4.2,
        workLifeBalance: 3.8,
        growthOpportunity: 4.5
      },
      positive: [
        "成長市場で将来性がある",
        "大きな案件に携われる",
        "技術力が高く、プロダクトの信頼性が高い"
      ],
      negative: [
        "セールスサイクルが長い",
        "金融知識が必要で学習コストが高い"
      ]
    },
    matchScore: 75,
    tags: ["Fintech", "決済", "Series D", "高年収"]
  },
  {
    id: 4,
    name: "グロースマーケット株式会社",
    logo: "GM",
    industry: "Marketing Tech",
    subIndustry: "広告運用",
    founded: 2020,
    headquarters: "東京都目黒区",
    ceo: "鈴木 美咲",
    capital: "1億円",
    mission: "マーケティングの民主化",
    vision: "中小企業でも大企業並みのマーケティングを",
    description: "AI活用した広告運用自動化ツールを提供。少人数でも効果的なデジタルマーケティングを実現。",
    employees: {
      current: 35,
      history: [
        { year: 2021, count: 10 },
        { year: 2022, count: 18 },
        { year: 2023, count: 28 },
        { year: 2024, count: 35 }
      ],
      sources: ["Wantedly", "コーポレートサイト"]
    },
    funding: {
      stage: "Series A",
      total: "5億円",
      rounds: [
        { date: "2021-01", amount: "5000万円", stage: "Seed", investors: ["エンジェル投資家"] },
        { date: "2022-08", amount: "1.5億円", stage: "Pre-Series A", investors: ["マーケVC"] },
        { date: "2023-12", amount: "3億円", stage: "Series A", investors: ["テックファンド"] }
      ]
    },
    valuation: {
      estimated: "20億円",
      method: "PSR倍率法",
      lastUpdated: "2024-01",
      comparables: [
        { name: "類似L社", value: "15億円" },
        { name: "類似M社", value: "25億円" },
        { name: "業界平均", value: "18億円" }
      ]
    },
    financials: {
      revenue: [
        { year: 2022, amount: "5000万円" },
        { year: 2023, amount: "1.5億円" },
        { year: 2024, amount: "3.5億円（予測）" }
      ],
      source: "官報決算公告",
      growthRate: "133%"
    },
    salesInfo: {
      positions: 3,
      salaryRange: "450-700万円",
      incentive: true,
      incentiveDetail: "月次達成ボーナス + 年間表彰",
      avgAchievementRate: "115%",
      teamSize: "8名",
      structure: "少数精鋭、全員がフルサイクル",
      products: ["SaaS"],
      targetCustomers: ["SMB"],
      salesCycle: "2週間-1ヶ月",
      evaluationSystem: "OKR + 360度評価"
    },
    cases: [
      {
        id: 1,
        client: "D2CブランドN社",
        industry: "小売",
        size: "15名",
        result: "広告ROI 200%改善",
        summary: "AIによる入札最適化"
      }
    ],
    culture: {
      workStyle: "フルリモート",
      averageAge: 26,
      benefits: ["完全フレックス", "ワーケーション制度", "勉強会参加費支援"],
      atmosphere: "スタートアップらしいスピード感。裁量が大きい"
    },
    reviews: {
      overall: 4.3,
      categories: {
        quotaPressure: 3.2,
        productEase: 4.5,
        incentiveReturn: 3.5,
        workLifeBalance: 4.5,
        growthOpportunity: 4.8
      },
      positive: [
        "裁量が大きく成長できる",
        "プロダクトが使いやすく商談が進めやすい",
        "自由な働き方ができる"
      ],
      negative: [
        "組織がまだ小さく、仕組み化されていない部分も",
        "給与レンジは他社に比べてやや低め"
      ]
    },
    matchScore: 91,
    tags: ["Marketing Tech", "AI", "Series A", "フルリモート"]
  },
  {
    id: 5,
    name: "ヘルステック・ソリューションズ株式会社",
    logo: "HS",
    industry: "Health Tech",
    subIndustry: "医療DX",
    founded: 2016,
    headquarters: "東京都新宿区",
    ceo: "中村 健一",
    capital: "8億円",
    mission: "医療をもっと身近に、もっと便利に",
    vision: "日本の医療DXをリードする",
    description: "医療機関向けの業務効率化SaaSと、患者向けのヘルスケアアプリを提供。",
    employees: {
      current: 180,
      history: [
        { year: 2021, count: 90 },
        { year: 2022, count: 120 },
        { year: 2023, count: 150 },
        { year: 2024, count: 180 }
      ],
      sources: ["LinkedIn", "Wantedly", "IR資料"]
    },
    funding: {
      stage: "Series C",
      total: "55億円",
      rounds: [
        { date: "2017-06", amount: "2億円", stage: "Seed", investors: ["ヘルスケアVC"] },
        { date: "2019-03", amount: "8億円", stage: "Series A", investors: ["大手製薬CVC"] },
        { date: "2021-01", amount: "20億円", stage: "Series B", investors: ["海外VC"] },
        { date: "2023-04", amount: "25億円", stage: "Series C", investors: ["メガファンド"] }
      ]
    },
    valuation: {
      estimated: "180億円",
      method: "DCF法",
      lastUpdated: "2023-12",
      comparables: [
        { name: "類似O社", value: "150億円" },
        { name: "類似P社", value: "200億円" },
        { name: "業界平均", value: "120億円" }
      ]
    },
    financials: {
      revenue: [
        { year: 2022, amount: "12億円" },
        { year: 2023, amount: "22億円" },
        { year: 2024, amount: "35億円（予測）" }
      ],
      source: "官報決算公告",
      growthRate: "59%"
    },
    salesInfo: {
      positions: 6,
      salaryRange: "550-850万円",
      incentive: true,
      incentiveDetail: "年2回の業績連動賞与",
      avgAchievementRate: "108%",
      teamSize: "30名",
      structure: "病院向け / クリニック向け / 製薬企業向けの3チーム制",
      products: ["SaaS", "アプリ"],
      targetCustomers: ["Mid-Market", "Enterprise"],
      salesCycle: "3-12ヶ月",
      evaluationSystem: "MBO"
    },
    cases: [
      {
        id: 1,
        client: "総合病院Q",
        industry: "医療",
        size: "800名",
        result: "事務作業時間50%削減",
        summary: "電子カルテ連携による業務効率化"
      },
      {
        id: 2,
        client: "クリニックチェーンR",
        industry: "医療",
        size: "200名",
        result: "患者満足度20%向上",
        summary: "オンライン予約システムの導入"
      }
    ],
    culture: {
      workStyle: "ハイブリッド（週2日出社）",
      averageAge: 32,
      benefits: ["医療費補助", "健康診断充実", "産休育休取得実績多数"],
      atmosphere: "社会貢献性の高いミッションに共感するメンバーが多い"
    },
    reviews: {
      overall: 4.0,
      categories: {
        quotaPressure: 3.5,
        productEase: 3.5,
        incentiveReturn: 3.8,
        workLifeBalance: 4.2,
        growthOpportunity: 4.0
      },
      positive: [
        "社会的意義のある仕事ができる",
        "医療業界の知見が身につく",
        "安定した成長基盤"
      ],
      negative: [
        "医療業界特有の長い意思決定プロセス",
        "規制対応などの知識が必要"
      ]
    },
    matchScore: 72,
    tags: ["Health Tech", "医療DX", "Series C", "社会貢献"]
  },
  {
    id: 6,
    name: "エデュケーション・フューチャー株式会社",
    logo: "EF",
    industry: "Ed Tech",
    subIndustry: "オンライン学習",
    founded: 2019,
    headquarters: "東京都品川区",
    ceo: "高橋 裕子",
    capital: "2億円",
    mission: "学びの機会を、すべての人に",
    vision: "教育格差のない社会を実現する",
    description: "社会人向けオンライン学習プラットフォームを運営。ビジネススキルからプログラミングまで幅広いコンテンツを提供。",
    employees: {
      current: 65,
      history: [
        { year: 2021, count: 20 },
        { year: 2022, count: 35 },
        { year: 2023, count: 50 },
        { year: 2024, count: 65 }
      ],
      sources: ["Wantedly", "LinkedIn"]
    },
    funding: {
      stage: "Series B",
      total: "12億円",
      rounds: [
        { date: "2020-03", amount: "8000万円", stage: "Seed", investors: ["教育系エンジェル"] },
        { date: "2021-06", amount: "3億円", stage: "Series A", investors: ["EdTech Fund"] },
        { date: "2023-01", amount: "8億円", stage: "Series B", investors: ["大手出版社CVC", "海外VC"] }
      ]
    },
    valuation: {
      estimated: "40億円",
      method: "PSR倍率法",
      lastUpdated: "2023-12",
      comparables: [
        { name: "類似S社", value: "35億円" },
        { name: "類似T社", value: "50億円" },
        { name: "業界平均", value: "30億円" }
      ]
    },
    financials: {
      revenue: [
        { year: 2022, amount: "3億円" },
        { year: 2023, amount: "6億円" },
        { year: 2024, amount: "12億円（予測）" }
      ],
      source: "官報決算公告",
      growthRate: "100%"
    },
    salesInfo: {
      positions: 4,
      salaryRange: "480-720万円",
      incentive: true,
      incentiveDetail: "法人契約獲得ボーナス + 継続率連動インセンティブ",
      avgAchievementRate: "112%",
      teamSize: "15名",
      structure: "法人営業 / パートナー営業の2チーム制",
      products: ["SaaS", "コンテンツ"],
      targetCustomers: ["SMB", "Mid-Market"],
      salesCycle: "1-3ヶ月",
      evaluationSystem: "OKR"
    },
    cases: [
      {
        id: 1,
        client: "人材会社U社",
        industry: "人材",
        size: "300名",
        result: "社員スキルアップ率40%向上",
        summary: "全社員向け学習プログラムの導入"
      }
    ],
    culture: {
      workStyle: "フルリモート可",
      averageAge: 29,
      benefits: ["自社サービス無料利用", "書籍購入無制限", "カンファレンス登壇支援"],
      atmosphere: "学習意欲の高いメンバーが多い。知識共有が活発"
    },
    reviews: {
      overall: 4.2,
      categories: {
        quotaPressure: 3.3,
        productEase: 4.2,
        incentiveReturn: 3.6,
        workLifeBalance: 4.5,
        growthOpportunity: 4.3
      },
      positive: [
        "自己成長の機会が多い",
        "教育という社会的意義のある事業",
        "柔軟な働き方"
      ],
      negative: [
        "競合が多い市場",
        "ベンチャーならではの変化の多さ"
      ]
    },
    matchScore: 84,
    tags: ["Ed Tech", "オンライン学習", "Series B", "フルリモート"]
  }
];

export const industries = [
  { id: "saas", label: "SaaS", count: 24 },
  { id: "fintech", label: "Fintech", count: 18 },
  { id: "hrtech", label: "HR Tech", count: 15 },
  { id: "healthtech", label: "Health Tech", count: 12 },
  { id: "edtech", label: "Ed Tech", count: 10 },
  { id: "marketingtech", label: "Marketing Tech", count: 8 }
];

export const employeeSizes = [
  { id: "10-50", label: "10-50名", min: 10, max: 50 },
  { id: "50-100", label: "50-100名", min: 50, max: 100 },
  { id: "100-200", label: "100-200名", min: 100, max: 200 },
  { id: "200+", label: "200名以上", min: 200, max: 10000 }
];

export const fundingStages = [
  { id: "seed", label: "Seed" },
  { id: "seriesA", label: "Series A" },
  { id: "seriesB", label: "Series B" },
  { id: "seriesC", label: "Series C" },
  { id: "seriesD", label: "Series D以降" }
];

export const salaryRanges = [
  { id: "400-500", label: "400-500万円", min: 400, max: 500 },
  { id: "500-600", label: "500-600万円", min: 500, max: 600 },
  { id: "600-800", label: "600-800万円", min: 600, max: 800 },
  { id: "800+", label: "800万円以上", min: 800, max: 10000 }
];
