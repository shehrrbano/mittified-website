import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';

export default function Layout() {
  const { pathname } = useLocation();
  const showSearch = pathname.startsWith('/category');
  const minimalFooter = pathname.startsWith('/article') || pathname.startsWith('/category');
  return (
    <div className="app-shell">
      <Header withSearch={showSearch} />
      <main>
        <Outlet />
      </main>
      <Footer minimal={minimalFooter} />
    </div>
  );
}
