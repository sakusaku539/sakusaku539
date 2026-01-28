import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  Briefcase,
  Award,
  Heart,
  Clock,
  Edit2,
  Save,
  X,
  Building2,
  TrendingUp,
  Target,
  CheckCircle,
  PlusCircle
} from 'lucide-react';
import { companies } from '../data/companies';

function MiniChart({ data }) {
  const max = Math.max(...data.map(d => d.count));
  const min = Math.min(...data.map(d => d.count));
  const range = max - min || 1;

  return (
    <div className="flex items-end gap-0.5 h-6">
      {data.map((d, i) => (
        <div
          key={i}
          className="bg-emerald-500/60 rounded-sm w-2"
          style={{ height: `${((d.count - min) / range) * 100}%`, minHeight: '4px' }}
        />
      ))}
    </div>
  );
}

function ProfileSection({ profile, isEditing, setIsEditing, onSave }) {
  const [editedProfile, setEditedProfile] = useState(profile);

  const handleSave = () => {
    onSave(editedProfile);
    setIsEditing(false);
  };

  return (
    <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white">プロフィール</h2>
        {isEditing ? (
          <div className="flex gap-2">
            <button
              onClick={() => setIsEditing(false)}
              className="p-2 rounded-lg bg-navy-700 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 rounded-lg bg-emerald-500 text-navy-900 font-medium flex items-center gap-2 hover:bg-emerald-400 transition-colors"
            >
              <Save className="w-4 h-4" />
              保存
            </button>
          </div>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="px-4 py-2 rounded-lg bg-navy-700 text-gray-300 font-medium flex items-center gap-2 hover:bg-navy-600 transition-colors"
          >
            <Edit2 className="w-4 h-4" />
            編集
          </button>
        )}
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex flex-col items-center">
          <div className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
            {profile.name.charAt(0)}
          </div>
          {isEditing && (
            <button className="mt-2 text-sm text-emerald-400 hover:text-emerald-300">
              写真を変更
            </button>
          )}
        </div>

        <div className="flex-1 space-y-4">
          {isEditing ? (
            <>
              <div>
                <label className="text-gray-400 text-sm block mb-1">名前</label>
                <input
                  type="text"
                  value={editedProfile.name}
                  onChange={(e) => setEditedProfile({ ...editedProfile, name: e.target.value })}
                  className="w-full px-4 py-2 bg-navy-700 border border-navy-600 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm block mb-1">メールアドレス</label>
                <input
                  type="email"
                  value={editedProfile.email}
                  onChange={(e) => setEditedProfile({ ...editedProfile, email: e.target.value })}
                  className="w-full px-4 py-2 bg-navy-700 border border-navy-600 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm block mb-1">自己紹介</label>
                <textarea
                  value={editedProfile.bio}
                  onChange={(e) => setEditedProfile({ ...editedProfile, bio: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 bg-navy-700 border border-navy-600 rounded-lg text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <h3 className="text-2xl font-bold text-white">{profile.name}</h3>
                <p className="text-gray-400">{profile.email}</p>
              </div>
              <p className="text-gray-300">{profile.bio}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function ExperienceSection({ experience, isEditing, onUpdate }) {
  const [editedExperience, setEditedExperience] = useState(experience);

  const handleChange = (field, value) => {
    setEditedExperience({ ...editedExperience, [field]: value });
    onUpdate({ ...editedExperience, [field]: value });
  };

  const toggleItem = (field, item) => {
    const current = editedExperience[field] || [];
    const updated = current.includes(item)
      ? current.filter(i => i !== item)
      : [...current, item];
    handleChange(field, updated);
  };

  return (
    <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
      <h2 className="text-xl font-semibold text-white mb-6">経験・スキル</h2>

      <div className="space-y-6">
        <div>
          <label className="text-gray-400 text-sm block mb-2">営業経験年数</label>
          {isEditing ? (
            <select
              value={editedExperience.yearsOfExperience}
              onChange={(e) => handleChange('yearsOfExperience', e.target.value)}
              className="w-full px-4 py-2 bg-navy-700 border border-navy-600 rounded-lg text-white focus:outline-none focus:border-emerald-500"
            >
              <option value="">選択してください</option>
              <option value="0-1">1年未満</option>
              <option value="1-3">1-3年</option>
              <option value="3-5">3-5年</option>
              <option value="5-10">5-10年</option>
              <option value="10+">10年以上</option>
            </select>
          ) : (
            <p className="text-white font-medium">{experience.yearsOfExperience || '未設定'}</p>
          )}
        </div>

        <div>
          <label className="text-gray-400 text-sm block mb-2">扱った商材</label>
          {isEditing ? (
            <div className="flex flex-wrap gap-2">
              {['SaaS', 'ハードウェア', '有形商材', '無形商材', '広告', '人材', 'コンサルティング'].map((item) => (
                <button
                  key={item}
                  onClick={() => toggleItem('products', item)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    editedExperience.products?.includes(item)
                      ? 'bg-emerald-500 text-navy-900'
                      : 'bg-navy-700 text-gray-300 hover:bg-navy-600'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {experience.products?.length > 0 ? (
                experience.products.map((item, i) => (
                  <span key={i} className="px-3 py-1 bg-navy-700 text-gray-300 rounded-full text-sm">
                    {item}
                  </span>
                ))
              ) : (
                <p className="text-gray-500">未設定</p>
              )}
            </div>
          )}
        </div>

        <div>
          <label className="text-gray-400 text-sm block mb-2">担当顧客規模</label>
          {isEditing ? (
            <div className="flex flex-wrap gap-2">
              {['SMB', 'Mid-Market', 'Enterprise', '官公庁'].map((item) => (
                <button
                  key={item}
                  onClick={() => toggleItem('customerSegments', item)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    editedExperience.customerSegments?.includes(item)
                      ? 'bg-emerald-500 text-navy-900'
                      : 'bg-navy-700 text-gray-300 hover:bg-navy-600'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {experience.customerSegments?.length > 0 ? (
                experience.customerSegments.map((item, i) => (
                  <span key={i} className="px-3 py-1 bg-navy-700 text-gray-300 rounded-full text-sm">
                    {item}
                  </span>
                ))
              ) : (
                <p className="text-gray-500">未設定</p>
              )}
            </div>
          )}
        </div>

        <div>
          <label className="text-gray-400 text-sm block mb-2">実績（達成率等）</label>
          {isEditing ? (
            <input
              type="text"
              value={editedExperience.achievements}
              onChange={(e) => handleChange('achievements', e.target.value)}
              placeholder="例: 年間達成率120%、新規開拓50社"
              className="w-full px-4 py-2 bg-navy-700 border border-navy-600 rounded-lg text-white focus:outline-none focus:border-emerald-500"
            />
          ) : (
            <p className="text-white">{experience.achievements || '未設定'}</p>
          )}
        </div>
      </div>
    </div>
  );
}

function FavoriteCompanies({ favoriteIds }) {
  const favoriteCompanies = companies.filter(c => favoriteIds.includes(c.id));

  return (
    <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white">お気に入り企業</h2>
        <Link to="/companies" className="text-emerald-400 text-sm hover:text-emerald-300">
          企業を探す
        </Link>
      </div>

      {favoriteCompanies.length > 0 ? (
        <div className="space-y-4">
          {favoriteCompanies.map((company) => (
            <Link
              key={company.id}
              to={`/companies/${company.id}`}
              className="block p-4 bg-navy-700 rounded-lg hover:bg-navy-600 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center text-white font-bold">
                  {company.logo}
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-medium">{company.name}</h3>
                  <p className="text-gray-400 text-sm">{company.industry}</p>
                </div>
                <div className="text-right">
                  <p className="text-emerald-400 font-bold">{company.matchScore}%</p>
                  <p className="text-gray-500 text-xs">マッチ度</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <Heart className="w-12 h-12 text-gray-600 mx-auto mb-3" />
          <p className="text-gray-400 mb-2">お気に入り企業がありません</p>
          <Link to="/companies" className="text-emerald-400 hover:text-emerald-300">
            企業を探しに行く
          </Link>
        </div>
      )}
    </div>
  );
}

function MatchingHistory({ history }) {
  return (
    <div className="bg-navy-800 rounded-xl p-6 border border-navy-700">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white">マッチング履歴</h2>
        <Link to="/matching" className="text-emerald-400 text-sm hover:text-emerald-300">
          診断を始める
        </Link>
      </div>

      {history.length > 0 ? (
        <div className="space-y-4">
          {history.map((item, index) => (
            <div key={index} className="p-4 bg-navy-700 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400 text-sm">{item.date}</span>
                <span className="text-emerald-400 font-medium">{item.matchCount}社マッチ</span>
              </div>
              <div className="flex items-center gap-2">
                {item.topMatches.map((company, i) => (
                  <Link
                    key={i}
                    to={`/companies/${company.id}`}
                    className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center text-white text-sm font-bold hover:scale-110 transition-transform"
                  >
                    {company.logo}
                  </Link>
                ))}
                {item.matchCount > 3 && (
                  <span className="text-gray-500 text-sm">+{item.matchCount - 3}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <Target className="w-12 h-12 text-gray-600 mx-auto mb-3" />
          <p className="text-gray-400 mb-2">まだ診断を受けていません</p>
          <Link to="/matching" className="text-emerald-400 hover:text-emerald-300">
            マッチング診断を始める
          </Link>
        </div>
      )}
    </div>
  );
}

export default function MyPage() {
  const [isEditing, setIsEditing] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const [profile, setProfile] = useState({
    name: '山田 太郎',
    email: 'yamada@example.com',
    bio: 'SaaS企業でのフィールドセールスを5年経験。中小企業向けの営業を得意としています。'
  });

  const [experience, setExperience] = useState({
    yearsOfExperience: '5-10',
    products: ['SaaS', '無形商材'],
    customerSegments: ['SMB', 'Mid-Market'],
    achievements: '年間達成率120%、新規開拓50社、社内MVP受賞'
  });

  const favoriteIds = [1, 2, 4];

  const matchingHistory = [
    {
      date: '2024年1月15日',
      matchCount: 12,
      topMatches: companies.slice(0, 3)
    },
    {
      date: '2024年1月10日',
      matchCount: 8,
      topMatches: companies.slice(2, 5)
    }
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      <h1 className="text-3xl font-bold text-white mb-8">マイページ</h1>

      <div className="space-y-6">
        <ProfileSection
          profile={profile}
          isEditing={isEditing}
          setIsEditing={setIsEditing}
          onSave={setProfile}
        />

        <ExperienceSection
          experience={experience}
          isEditing={isEditing}
          onUpdate={setExperience}
        />

        <div className="grid md:grid-cols-2 gap-6">
          <FavoriteCompanies favoriteIds={favoriteIds} />
          <MatchingHistory history={matchingHistory} />
        </div>
      </div>
    </div>
  );
}
