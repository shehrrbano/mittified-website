import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { ArrowRight, User } from '../../components/icons.jsx';

export default function AdminLogin() {
  const { isAuthed, signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('admin@mittified.com');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (isAuthed) {
    const next = location.state?.from?.pathname || '/admin';
    return <Navigate to={next} replace />;
  }

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await signIn(email, password);
      const next = location.state?.from?.pathname || '/admin';
      navigate(next, { replace: true });
    } catch (err) {
      setError(err?.response?.data?.error || 'Login failed');
    }
    setBusy(false);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: 'var(--bg)' }}>
      <div className="card card-pad" style={{ width: 'min(100%, 420px)', padding: 28 }}>
        <Link to="/" className="brand" style={{ display: 'inline-block', marginBottom: 6 }}><img src="/logo.png" alt="Mittified" style={{ height: '96px' }} /></Link>
        <div className="text-muted" style={{ fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 22 }}>
          Admin Hub
        </div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, margin: '0 0 18px' }}>Sign in</h1>
        {error && (
          <div style={{ background: 'var(--red-soft)', color: 'var(--red)', padding: '10px 12px', borderRadius: 8, marginBottom: 14, fontSize: 13 }}>
            {error}
          </div>
        )}
        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <label htmlFor="email" className="text-muted" style={{ fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase' }}>Email</label>
          <input id="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} type="email" autoFocus />
          <label htmlFor="password" className="text-muted" style={{ fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: 6 }}>Password</label>
          <input id="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} type="password" />
          <button className="btn btn-primary" type="submit" disabled={busy} style={{ marginTop: 14, justifyContent: 'center' }}>
            <User size={14} /> {busy ? 'Signing in…' : 'Enter Admin'} <ArrowRight size={14} />
          </button>
        </form>
        <div className="text-dim" style={{ fontSize: 12, marginTop: 16 }}>
          Default: <strong>admin@mittified.com</strong> / <strong>admin123</strong>
        </div>
      </div>
    </div>
  );
}
