export type StatusType =
  | "葬儀進行中"
  | "行政手続き期間"
  | "香典返し準備期間"
  | "四十九日準備期間"
  | "相続・お墓検討期間"
  | "フォロー完了";

export type Urgency = "red" | "yellow" | "green";

export type HandbookStatus = "利用中" | "未利用";

export interface FamilyMember {
  name: string;
  relation: string;
  age: number;
  mutualAidMember: boolean;
}

export interface TimelineEvent {
  date: string;
  description: string;
  source?: "喪主手帳データ" | "システム";
}

export interface RecommendedAction {
  label: string;
  urgency: Urgency;
  timing: string;
  buttonLabel: string;
  reason?: string;
}

export interface Customer {
  id: number;
  mournerName: string;
  mournerAge: number;
  mournerGender: string;
  deceasedName: string;
  deceasedAge: number;
  relation: string;
  funeralDate: string;
  funeralType: string;
  funeralCost: number;
  attendees?: number;
  status: StatusType;
  handbookStatus: HandbookStatus;
  completedTasks: number;
  totalTasks: number;
  nextAction: string;
  urgency: Urgency;
  mutualAid?: { name: string; number: string };
  family: FamilyMember[];
  timeline: TimelineEvent[];
  recommendedActions: RecommendedAction[];
  daysSinceFuneral: number;
}

export const statusConfig: Record<StatusType, { color: string; bgColor: string; description: string }> = {
  "葬儀進行中": { color: "text-red-700", bgColor: "bg-red-100 border-red-300", description: "打合せ〜施行完了まで" },
  "行政手続き期間": { color: "text-orange-700", bgColor: "bg-orange-100 border-orange-300", description: "施行後〜14日。年金届出・保険届出等" },
  "香典返し準備期間": { color: "text-yellow-700", bgColor: "bg-yellow-100 border-yellow-300", description: "14日〜45日。香典帳整理・返礼品手配" },
  "四十九日準備期間": { color: "text-blue-700", bgColor: "bg-blue-100 border-blue-300", description: "45日前後。法要準備・本位牌・仏壇" },
  "相続・お墓検討期間": { color: "text-purple-700", bgColor: "bg-purple-100 border-purple-300", description: "3ヶ月〜10ヶ月。遺産分割・不動産登記・お墓" },
  "フォロー完了": { color: "text-gray-700", bgColor: "bg-gray-100 border-gray-300", description: "一周忌完了。互助会再案内候補" },
};

export const customers: Customer[] = [
  {
    id: 1,
    mournerName: "田中花子",
    mournerAge: 68,
    mournerGender: "女性",
    deceasedName: "田中太郎",
    deceasedAge: 72,
    relation: "配偶者",
    funeralDate: "2026/2/15",
    funeralType: "家族葬",
    funeralCost: 1120000,
    attendees: 18,
    status: "香典返し準備期間",
    handbookStatus: "利用中",
    completedTasks: 8,
    totalTasks: 23,
    nextAction: "返礼品を案内",
    urgency: "yellow",
    mutualAid: { name: "田中太郎", number: "#A-1234" },
    family: [
      { name: "田中一郎", relation: "長男", age: 42, mutualAidMember: false },
      { name: "田中美紀", relation: "長女", age: 39, mutualAidMember: false },
    ],
    daysSinceFuneral: 31,
    timeline: [
      { date: "3/18", description: "AIチャットで「相続税の基礎控除」を質問", source: "喪主手帳データ" },
      { date: "3/15", description: "手続き「年金受給停止届」を完了にチェック", source: "喪主手帳データ" },
      { date: "3/12", description: "ステータスが「香典返し準備期間」に自動遷移", source: "システム" },
      { date: "3/10", description: "手続き「世帯主変更届」を完了にチェック", source: "喪主手帳データ" },
      { date: "3/5", description: "手続き「死亡届提出」を完了にチェック", source: "喪主手帳データ" },
      { date: "2/28", description: "ステータスが「行政手続き期間」に自動遷移", source: "システム" },
      { date: "2/15", description: "葬儀施行完了" },
      { date: "2/13", description: "喪主手帳を利用開始（LINE友だち追加）" },
      { date: "2/12", description: "葬儀打合せ実施（担当：山本ディレクター）" },
    ],
    recommendedActions: [
      { label: "返礼品カタログの案内", urgency: "yellow", timing: "今週中", buttonLabel: "アクション実行" },
      { label: "仏壇・本位牌の案内", urgency: "green", timing: "四十九日2週間前", buttonLabel: "予約する" },
      { label: "提携司法書士への送客", urgency: "green", timing: "相続税について質問あり", buttonLabel: "送客する", reason: "相続税について質問あり" },
      { label: "互助会案内（対象：田中一郎・田中美紀）", urgency: "green" as Urgency, timing: "", buttonLabel: "リスト追加" },
    ],
  },
  {
    id: 2,
    mournerName: "佐藤美智子",
    mournerAge: 75,
    mournerGender: "女性",
    deceasedName: "佐藤健一",
    deceasedAge: 81,
    relation: "配偶者",
    funeralDate: "2026/1/20",
    funeralType: "一般葬",
    funeralCost: 1850000,
    attendees: 45,
    status: "四十九日準備期間",
    handbookStatus: "利用中",
    completedTasks: 14,
    totalTasks: 23,
    nextAction: "法要プランを案内",
    urgency: "yellow",
    family: [
      { name: "佐藤大輔", relation: "長男", age: 48, mutualAidMember: false },
    ],
    daysSinceFuneral: 57,
    timeline: [
      { date: "3/15", description: "四十九日法要の僧侶を手配済み", source: "喪主手帳データ" },
      { date: "3/10", description: "ステータスが「四十九日準備期間」に自動遷移", source: "システム" },
      { date: "3/1", description: "返礼品の発送完了", source: "喪主手帳データ" },
      { date: "2/20", description: "香典帳の整理完了", source: "喪主手帳データ" },
      { date: "1/20", description: "葬儀施行完了" },
    ],
    recommendedActions: [
      { label: "法要プランの案内", urgency: "yellow", timing: "今週中", buttonLabel: "アクション実行" },
      { label: "仏壇の案内", urgency: "green", timing: "四十九日後", buttonLabel: "予約する" },
    ],
  },
  {
    id: 3,
    mournerName: "山田洋子",
    mournerAge: 62,
    mournerGender: "女性",
    deceasedName: "山田正雄",
    deceasedAge: 68,
    relation: "配偶者",
    funeralDate: "2025/12/10",
    funeralType: "家族葬",
    funeralCost: 980000,
    attendees: 12,
    status: "相続・お墓検討期間",
    handbookStatus: "利用中",
    completedTasks: 18,
    totalTasks: 23,
    nextAction: "お墓紹介",
    urgency: "green",
    family: [
      { name: "山田健太", relation: "長男", age: 35, mutualAidMember: false },
      { name: "山田由美", relation: "長女", age: 32, mutualAidMember: false },
    ],
    daysSinceFuneral: 98,
    timeline: [
      { date: "3/5", description: "お墓の見学予約", source: "喪主手帳データ" },
      { date: "2/15", description: "遺産分割協議書を作成", source: "喪主手帳データ" },
      { date: "1/20", description: "ステータスが「相続・お墓検討期間」に自動遷移", source: "システム" },
      { date: "12/10", description: "葬儀施行完了" },
    ],
    recommendedActions: [
      { label: "お墓紹介", urgency: "green", timing: "余裕あり", buttonLabel: "送客する" },
      { label: "相続士業送客", urgency: "green", timing: "余裕あり", buttonLabel: "送客する" },
    ],
  },
  {
    id: 4,
    mournerName: "鈴木恵子",
    mournerAge: 78,
    mournerGender: "女性",
    deceasedName: "鈴木勝",
    deceasedAge: 85,
    relation: "配偶者",
    funeralDate: "2025/9/5",
    funeralType: "家族葬",
    funeralCost: 890000,
    attendees: 10,
    status: "フォロー完了",
    handbookStatus: "利用中",
    completedTasks: 23,
    totalTasks: 23,
    nextAction: "互助会案内（子世代）",
    urgency: "green",
    family: [
      { name: "鈴木一郎", relation: "長男", age: 52, mutualAidMember: false },
      { name: "鈴木真理子", relation: "長女", age: 49, mutualAidMember: false },
    ],
    daysSinceFuneral: 194,
    timeline: [
      { date: "3/5", description: "一周忌の案内送付", source: "システム" },
      { date: "12/1", description: "相続登記完了", source: "喪主手帳データ" },
      { date: "9/5", description: "葬儀施行完了" },
    ],
    recommendedActions: [
      { label: "互助会案内（対象：鈴木一郎・鈴木真理子）", urgency: "green", timing: "余裕あり", buttonLabel: "リスト追加" },
    ],
  },
  {
    id: 5,
    mournerName: "高橋良子",
    mournerAge: 70,
    mournerGender: "女性",
    deceasedName: "高橋誠",
    deceasedAge: 77,
    relation: "配偶者",
    funeralDate: "2026/3/10",
    funeralType: "家族葬",
    funeralCost: 1050000,
    attendees: 15,
    status: "行政手続き期間",
    handbookStatus: "未利用",
    completedTasks: 2,
    totalTasks: 23,
    nextAction: "喪主手帳の利用促進",
    urgency: "red",
    family: [
      { name: "高橋太一", relation: "長男", age: 45, mutualAidMember: false },
    ],
    daysSinceFuneral: 8,
    timeline: [
      { date: "3/12", description: "ステータスが「行政手続き期間」に自動遷移", source: "システム" },
      { date: "3/10", description: "葬儀施行完了" },
      { date: "3/8", description: "葬儀打合せ実施（担当：佐々木ディレクター）" },
    ],
    recommendedActions: [
      { label: "喪主手帳の利用促進", urgency: "red", timing: "至急", buttonLabel: "LINE案内を送信" },
      { label: "行政手続きサポート", urgency: "yellow", timing: "今週中", buttonLabel: "アクション実行" },
    ],
  },
];

export const actionTriggers = [
  { icon: "🔔", customer: "田中花子", message: "「香典返し準備期間」に入りました", action: "CS部：返礼品カタログを案内してください" },
  { icon: "🔔", customer: "佐藤美智子", message: "AIチャットで「相続税」について質問しました", action: "士業送客のチャンスです" },
  { icon: "🔔", customer: "山田洋子", message: "四十九日まで残り14日です", action: "法要プランを案内してください" },
  { icon: "🔔", customer: "鈴木一郎", message: "（故人の子）が「遺族（互助会未加入）」です", action: "互助会案内のタイミングです" },
];

export interface Referral {
  mournerName: string;
  referralTarget: string;
  category: string;
  status: string;
  referralDate: string;
  fee: number | null;
}

export const referrals: Referral[] = [
  { mournerName: "田中花子", referralTarget: "山田税理士事務所", category: "相続税相談", status: "相談予約済み", referralDate: "3/18", fee: null },
  { mournerName: "佐藤美智子", referralTarget: "鈴木司法書士", category: "不動産登記", status: "成約", referralDate: "3/10", fee: 40000 },
  { mournerName: "山田洋子", referralTarget: "まごころ石材", category: "お墓", status: "見学予約済み", referralDate: "3/5", fee: null },
  { mournerName: "鈴木恵子", referralTarget: "山田税理士事務所", category: "準確定申告", status: "成約", referralDate: "2/20", fee: 50000 },
  { mournerName: "高橋良子", referralTarget: "カタログギフト ABC", category: "返礼品", status: "注文完了", referralDate: "2/15", fee: 30000 },
];

export interface ChecklistItem {
  id: string;
  label: string;
  completed: boolean;
  completedDate?: string;
  deadline?: string;
  daysLeft?: number;
}

export interface ChecklistCategory {
  name: string;
  items: ChecklistItem[];
}

export const checklistData: ChecklistCategory[] = [
  {
    name: "行政手続き（期限あり）",
    items: [
      { id: "a1", label: "死亡届の提出", completed: true, completedDate: "2/15" },
      { id: "a2", label: "火葬許可証の取得", completed: true, completedDate: "2/15" },
      { id: "a3", label: "世帯主変更届", completed: true, completedDate: "3/10" },
      { id: "a4", label: "年金受給停止届", completed: true, completedDate: "3/15" },
      { id: "a5", label: "健康保険資格喪失届", completed: false, deadline: "3/21", daysLeft: 3 },
      { id: "a6", label: "介護保険資格喪失届", completed: false, deadline: "3/21", daysLeft: 3 },
    ],
  },
  {
    name: "お金の手続き",
    items: [
      { id: "b1", label: "葬祭費の申請", completed: false, deadline: "2028/2/15" },
      { id: "b2", label: "高額療養費の申請", completed: false },
      { id: "b3", label: "生命保険の死亡保険金請求", completed: false, deadline: "2029/2/15" },
      { id: "b4", label: "銀行口座の凍結解除・名義変更", completed: false },
    ],
  },
  {
    name: "香典返し・法要",
    items: [
      { id: "c1", label: "香典帳の整理", completed: false },
      { id: "c2", label: "半返し金額の計算", completed: false },
      { id: "c3", label: "返礼品の手配", completed: false },
      { id: "c4", label: "四十九日法要の準備（僧侶・会場・案内状）", completed: false },
      { id: "c5", label: "本位牌の発注", completed: false },
      { id: "c6", label: "仏壇の購入", completed: false },
    ],
  },
  {
    name: "相続",
    items: [
      { id: "d1", label: "遺言書の確認", completed: false },
      { id: "d2", label: "相続人の確定（戸籍謄本収集）", completed: false },
      { id: "d3", label: "遺産分割協議", completed: false },
      { id: "d4", label: "準確定申告", completed: false, deadline: "2026/6/15" },
      { id: "d5", label: "不動産の相続登記", completed: false, deadline: "2029/2/15" },
      { id: "d6", label: "相続税の申告", completed: false, deadline: "2026/12/15" },
    ],
  },
];

export const chatMessages = [
  { sender: "user", name: "花子", text: "相続税って、うちの場合かかりますか？" },
  { sender: "ai", name: "AI", text: "ご状況を少し教えてください。ご主人の主な財産は不動産（ご自宅）と預貯金でしょうか？" },
  { sender: "user", name: "花子", text: "はい、自宅と預金が少しです" },
  { sender: "ai", name: "AI", text: "相続税には基礎控除があります。「3,000万円 ＋ 600万円 × 法定相続人の数」です。お子様が2人いらっしゃるので、法定相続人は花子さんを含めて3人。基礎控除は4,800万円になります。ご主人の財産総額がこの金額以下であれば、相続税はかかりません。正確な判断は税理士への相談をお勧めします。ご紹介しましょうか？" },
  { sender: "user", name: "花子", text: "はい、お願いします" },
  { sender: "ai", name: "AI", text: "担当の葬儀社（サンプル葬祭）と提携している税理士事務所をご紹介します。初回相談は無料です。予約を取りますか？" },
];

export const notifications = [
  { date: "3/18", message: "健康保険資格喪失届の期限があと3日です" },
  { date: "3/15", message: "年金受給停止届の完了おつかれさまでした ✓" },
  { date: "3/12", message: "香典返しの準備時期に入りました。半返しの目安はこちら →" },
  { date: "3/1", message: "四十九日まで1ヶ月を切りました。準備リストを確認 →" },
  { date: "2/28", message: "各手続きの進め方をまとめました。チェックリストを見る →" },
  { date: "2/13", message: "もしゅてちょうへようこそ。まずは「やること」リストを確認しましょう →" },
];
