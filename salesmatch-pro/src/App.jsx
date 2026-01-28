import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import CompaniesPage from './pages/CompaniesPage';
import CompanyDetailPage from './pages/CompanyDetailPage';
import MyPage from './pages/MyPage';
import MatchingPage from './pages/MatchingPage';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/companies" element={<CompaniesPage />} />
          <Route path="/companies/:id" element={<CompanyDetailPage />} />
          <Route path="/mypage" element={<MyPage />} />
          <Route path="/matching" element={<MatchingPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
