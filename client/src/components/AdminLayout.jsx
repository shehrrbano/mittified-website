import { NavLink, Link, Outlet, useNavigate } from 'react-router-dom';
import {
  Dashboard,
  FileEdit,
  Plus,
  ArrowRight,
} from './icons.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function AdminLayout({ variant = 'dashboard' }) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const onSignOut = () => { signOut(); navigate('/admin/login', { replace: true }); };
  return (
    <div className="admin-shell">
      <aside className="admin-side">
        {variant === 'dashboard' ? (
          <>
            <div className="admin-profile">
              <div className="avatar">A</div>
              <div>
                <div className="name">ADMIN PANEL</div>
                <div className="role">MITTIFIED MANAGEMENT</div>
              </div>
            </div>
          </>
        ) : (
          <div style={{ padding: '4px 0 22px', borderBottom: '1px solid var(--border-soft)' }}>
            <Link to="/admin" className="logo">Mittified</Link>
            <div className="sub">Admin Hub</div>
          </div>
        )}

        <nav className="admin-nav" aria-label="Admin">
          <NavLink to="/admin" end className={({ isActive }) => (isActive ? 'active' : '')}>
            <Dashboard size={18} /> Dashboard
          </NavLink>
          <NavLink to="/admin/content" className={({ isActive }) => (isActive ? 'active' : '')}>
            <FileEdit size={18} /> Content Manager
          </NavLink>
        </nav>

        {variant === 'dashboard' ? (
          <div className="footer-actions">
            <button onClick={onSignOut} className="settings-link" style={{ background: 'transparent', border: 'none', textAlign: 'left', cursor: 'pointer' }}>
              <ArrowRight size={16} /> Sign out
            </button>
            <Link to="/admin/editor" className="btn btn-primary" style={{ justifyContent: 'center' }}>
              <Plus size={14} /> Create New Article
            </Link>
          </div>
        ) : (
          <div className="admin-profile" style={{ borderTop: '1px solid var(--border-soft)', borderBottom: 'none', paddingTop: 18, justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <div className="avatar">{(user?.name || 'A').charAt(0).toUpperCase()}</div>
              <div>
                <div className="name" style={{ fontStyle: 'normal', fontFamily: 'var(--font-sans)', color: 'var(--text)', fontSize: 14 }}>
                  {user?.name || 'Admin User'}
                </div>
                <div className="role" style={{ textTransform: 'none', letterSpacing: 0 }}>
                  {user?.email || 'admin@mittified.com'}
                </div>
              </div>
            </div>
            <button onClick={onSignOut} className="btn-icon" aria-label="Sign out" title="Sign out"><ArrowRight size={16} /></button>
          </div>
        )}
      </aside>

      <Outlet />
    </div>
  );
}
