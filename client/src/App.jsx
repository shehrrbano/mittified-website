import { Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Layout from './components/Layout.jsx';
import AdminLayout from './components/AdminLayout.jsx';
import RequireAdmin from './components/RequireAdmin.jsx';
import Home from './pages/Home.jsx';
import Article from './pages/Article.jsx';
import Category from './pages/Category.jsx';
import Trending from './pages/Trending.jsx';
import Search from './pages/Search.jsx';
import AdminLogin from './pages/admin/Login.jsx';
import AdminDashboard from './pages/admin/Dashboard.jsx';
import ContentManager from './pages/admin/ContentManager.jsx';
import ArticleEditor from './pages/admin/ArticleEditor.jsx';
import Placeholder from './pages/admin/Placeholder.jsx';

function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'auto' }); }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 48 }}>404</h1>
      <p className="text-muted">That page is out of the news cycle.</p>
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollReset />
      <Routes>
        {/* Public site */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/article/:slug" element={<Article />} />
          <Route path="/category/:slug" element={<Category />} />
          <Route path="/trending" element={<Trending />} />
          <Route path="/search" element={<Search />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Login (public, no guard) */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Guarded admin area */}
        <Route element={<RequireAdmin />}>
          <Route element={<AdminLayout variant="dashboard" />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<Placeholder title="User Growth" subtitle="Audience signal and acquisition." />} />
          </Route>

          <Route element={<AdminLayout variant="cm" />}>
            <Route path="/admin/content" element={<ContentManager />} />
            <Route path="/admin/analytics" element={<Placeholder title="Analytics" subtitle="Reach, retention and reading depth." />} />
            <Route path="/admin/settings" element={<Placeholder title="Settings" subtitle="Workspace, branding and integrations." />} />
          </Route>

          <Route path="/admin/editor" element={<ArticleEditor />} />
          <Route path="/admin/editor/:id" element={<ArticleEditor />} />
        </Route>
      </Routes>
    </>
  );
}
