import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { adminArticles, adminDeleteArticle } from '../../api.js';
import {
  Search,
  Plus,
  Eye,
  Pencil,
  Trash,
  Image,
  User,
  Chevron,
} from '../../components/icons.jsx';

const STATUS_PILL = {
  published: { label: '● Published', cls: 'pill-green-outline' },
  draft: { label: '● Draft', cls: 'pill-yellow' },
  scheduled: { label: '◷ Scheduled', cls: 'pill-blue' },
};

export default function ContentManager() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');
  const [category, setCategory] = useState('');
  const [q, setQ] = useState(searchParams.get('q') || '');
  const [loading, setLoading] = useState(true);

  // Update URL when search changes
  const handleSearchChange = (e) => {
    const val = e.target.value;
    setQ(val);
    if (val) {
      searchParams.set('q', val);
    } else {
      searchParams.delete('q');
    }
    setSearchParams(searchParams, { replace: true });
  };

  useEffect(() => {
    setLoading(true);
    adminArticles({ page, limit: 10, status: status || 'all', category, q })
      .then((res) => {
        if (!res?.items) return;
        setTotal(res.total);
        setItems(
          res.items.map((a) => ({
            id: a._id,
            slug: a.slug,
            title: a.title,
            author: a.author,
            status: a.status,
            category: (a.category || 'general').replace(/^./, (c) => c.toUpperCase()),
            dateLabel: new Date(a.publishedAt || a.updatedAt || a.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: '2-digit' }),
            thumb: a.coverImage,
          }))
        );
      })
      .catch((err) => console.error('CM error:', err))
      .finally(() => setLoading(false));
  }, [page, status, category, q]);

  const remove = async (id) => {
    if (!confirm('Delete this article?')) return;
    try { await adminDeleteArticle(id); } catch { /* offline */ }
    setItems((arr) => arr.filter((a) => a.id !== id));
  };

  const pages = useMemo(() => {
    const pageCount = Math.max(1, Math.ceil(total / 10));
    return Array.from({ length: Math.min(pageCount, 3) }, (_, i) => i + 1);
  }, [total]);

  return (
    <div className="admin-main">
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 44, margin: 0 }}>Content Manager</h1>
        <p className="text-muted" style={{ margin: '8px 0 0' }}>Manage, edit, and publish articles across the platform.</p>
      </div>

      <div className="cm-toolbar">
        <div style={{ position: 'relative' }}>
          <span className="icon-search" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)' }}>
            <Search size={16} />
          </span>
          <input
            className="input input-search"
            placeholder="Search articles..."
            value={q}
            onChange={handleSearchChange}
            style={{ paddingLeft: 40 }}
          />
        </div>
        <select className="select" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Status</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="scheduled">Scheduled</option>
        </select>
        <select className="select" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Category</option>
          <option value="tech">Tech</option>
          <option value="culture">Culture</option>
          <option value="politics">Politics</option>
          <option value="sports">Sports</option>
          <option value="celebrities">Celebrities</option>
        </select>
        <Link to="/admin/editor" className="btn btn-primary"><Plus size={14} /> Create New Article</Link>
      </div>

      <div className="panel" style={{ padding: 0 }}>
        <table className="table">
          <thead>
            <tr>
              <th style={{ paddingLeft: 18 }}>Title</th>
              <th>Status</th>
              <th>Category</th>
              <th>Date</th>
              <th style={{ textAlign: 'right', paddingRight: 18 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: '100px 0', color: 'var(--text-dim)' }}>
                  Loading articles...
                </td>
              </tr>
            ) : items.length > 0 ? (
              items.map((row) => {
                const sp = STATUS_PILL[row.status] || STATUS_PILL.draft;
                return (
                  <tr key={row.id}>
                    <td style={{ paddingLeft: 18 }}>
                      <div className="title-cell">
                        <div className="thumb-tiny" style={{ backgroundImage: row.thumb ? `url(${row.thumb})` : 'none' }}>
                          {!row.thumb && <Image size={16} />}
                        </div>
                        <div>
                          <div style={{ fontWeight: 600 }}>{row.title}</div>
                          <div className="meta"><User size={11} /> {row.author || 'Mittified Desk'}</div>
                        </div>
                      </div>
                    </td>
                    <td><span className={`pill ${sp.cls}`}>{sp.label}</span></td>
                    <td><strong>{row.category}</strong></td>
                    <td>{row.dateLabel}</td>
                    <td style={{ textAlign: 'right', paddingRight: 18 }}>
                      <div className="actions-cell">
                        <Link to={`/article/${row.slug}`} target="_blank" className="row-icon" aria-label="Preview"><Eye size={14} /></Link>
                        <Link to={`/admin/editor/${row.id}`} className="row-icon"><Pencil size={14} /></Link>
                        <button className="row-icon danger" onClick={() => remove(row.id)}><Trash size={14} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: '100px 0', color: 'var(--text-dim)' }}>
                  No articles found matching your filters.
                </td>
              </tr>
            )}
            <tr><td colSpan={5} style={{ padding: 24 }} /></tr>
          </tbody>
        </table>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', borderTop: '1px solid var(--border-soft)' }}>
          <span className="text-dim" style={{ fontSize: 13 }}>
            Showing {(page - 1) * 10 + 1} to {Math.min(page * 10, total || items.length)} of {total || items.length} entries
          </span>
          <div className="pagination">
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} aria-label="Prev"><Chevron size={14} style={{ transform: 'rotate(180deg)' }} /></button>
            {pages.map((n) => (
              <button key={n} className={n === page ? 'active' : ''} onClick={() => setPage(n)}>{n}</button>
            ))}
            <button onClick={() => setPage((p) => p + 1)} aria-label="Next"><Chevron size={14} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
