import { Link } from 'react-router-dom';
import { TrendingUp, Mail, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy-800 border-t border-navy-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-navy-900" />
              </div>
              <span className="text-xl font-bold text-white">
                SalesMatch <span className="text-emerald-500">Pro</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm max-w-md">
              営業職に特化した転職情報サービス。データドリブンなアプローチで、
              あなたに最適な企業との出会いをサポートします。
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">サービス</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/companies" className="text-gray-400 hover:text-emerald-400 transition-colors text-sm">
                  企業を探す
                </Link>
              </li>
              <li>
                <Link to="/matching" className="text-gray-400 hover:text-emerald-400 transition-colors text-sm">
                  マッチング診断
                </Link>
              </li>
              <li>
                <Link to="/mypage" className="text-gray-400 hover:text-emerald-400 transition-colors text-sm">
                  マイページ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">お問い合わせ</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors text-sm flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  support@salesmatch.pro
                </a>
              </li>
              <li className="flex gap-4 pt-2">
                <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-navy-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2024 SalesMatch Pro. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-gray-400 text-sm">利用規約</a>
            <a href="#" className="text-gray-500 hover:text-gray-400 text-sm">プライバシーポリシー</a>
            <a href="#" className="text-gray-500 hover:text-gray-400 text-sm">特定商取引法</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
