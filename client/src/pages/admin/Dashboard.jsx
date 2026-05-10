import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminOverview } from '../../api.js';
import {
  Eye,
  FileEdit,
  Sync,
  Sparkles,
  Pencil,
  Trash,
  Clock,
  Plus,
} from '../../components/icons.jsx';

export default function AdminDashboard() {
  const [data, setData] = useState({
    kpis: {
      dailyViews: '0',
      totalArticles: 0,
      scheduled: 0,
      published: 0,
      drafts: 0,
    },
    recent: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminOverview()
      .then((res) => {
        if (!res?.kpis) return;
        const num = (n) =>
          n >= 1000 ? `${(n / 1000).toFixed(1)}K` : String(n);
        setData({
          kpis: {
            dailyViews: num(res.kpis.dailyViews || 0),
            totalArticles: res.kpis.totalArticles || 0,
            scheduled: res.kpis.scheduled || 0,
            published: res.kpis.published || 0,
            drafts: res.kpis.drafts || 0,
          },
          recent:
            (res.recent || []).map((a) => ({
              id: a._id,
              title: a.title?.slice(0, 40) + (a.title?.length > 40 ? '…' : ''),
              category: (a.category || '').replace(/^./, (c) => c.toUpperCase()),
            })),
        });
      })
      .catch((err) => console.error('Dashboard error:', err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="admin-main"><p>Loading dashboard...</p></div>;

  return (
    <div className="admin-main">
      <div className="admin-topbar">
        <h1>Dashboard</h1>
      </div>

      <div className="section-block">
        <div>
          <h2>Platform Overview</h2>
          <p className="lead">Real-time metrics from your content library.</p>
        </div>

        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="head">
              <span className="label">Total Views</span>
              <span className="icon"><Eye size={26} /></span>
            </div>
            <div className="value">{data.kpis.dailyViews}</div>
            <div className="meta">Cumulative lifetime views</div>
          </div>

          <div className="kpi-card">
            <div className="head">
              <span className="label">Articles</span>
              <span className="icon"><FileEdit size={26} /></span>
            </div>
            <div className="value">{data.kpis.totalArticles}</div>
            <div className="meta">
              {data.kpis.published} published, {data.kpis.drafts} drafts
            </div>
          </div>

          <div className="kpi-card">
            <div className="head">
              <span className="label">Scheduled</span>
              <span className="icon"><Clock size={26} /></span>
            </div>
            <div className="value purple">{data.kpis.scheduled}</div>
            <div className="meta">Posts set to go live later</div>
          </div>
        </div>
      </div>

      <div className="panel-grid" style={{ gridTemplateColumns: '1fr' }}>
        <div className="panel">
          <div className="panel-head">
            <h3>Recent Content</h3>
            <Link to="/admin/content" className="view-all-link">View All</Link>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th style={{ textAlign: 'right' }}>Manage</th>
              </tr>
            </thead>
            <tbody>
              {data.recent.length > 0 ? (
                data.recent.map((r) => (
                  <tr key={r.id}>
                    <td>{r.title}</td>
                    <td><span className="pill pill-muted" style={{ background: 'var(--bg-elev)' }}>{r.category}</span></td>
                    <td>
                      <div className="actions-cell">
                        <Link to={`/admin/editor/${r.id}`} className="row-icon"><Pencil size={14} /></Link>
                        <button className="row-icon danger"><Trash size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-dim)' }}>
                    No recent articles found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
