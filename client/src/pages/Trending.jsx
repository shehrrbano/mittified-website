import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchArticles } from '../api.js';
import { ArrowRight, Clock, Flame, Share } from '../components/icons.jsx';

export default function Trending() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchArticles({ trending: true, limit: 12 })
      .then((arr) => {
        if (Array.isArray(arr)) {
          setItems(
            arr.map((a) => ({
              slug: a.slug,
              category: (a.category || 'NEWS').toUpperCase(),
              title: a.title,
              image:
                a.coverImage ||
                'https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=1200&q=80',
              readMinutes: a.readMinutes || 5,
            }))
          );
        }
      })
      .catch((err) => console.error('Trending load error:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container" style={{ padding: '36px 0' }}>
      <div className="section-heading">
        <h2 style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <Flame size={16} className="text-green" /> Trending
        </h2>
        <span className="rule" />
      </div>

      {loading ? (
        <div style={{ padding: '100px 0', textAlign: 'center' }}>
          <p className="text-muted">Loading trending headlines...</p>
        </div>
      ) : items.length > 0 ? (
        <div className="grid-3">
          {items.map((d) => (
            <Link to={`/article/${d.slug || ''}`} key={d.slug || d.title} className="card drop-card">
              <div className="img" style={{ backgroundImage: `url(${d.image})` }}>
                <span className="badge pill pill-green-outline">{d.category}</span>
              </div>
              <div className="body">
                <h3>{d.title}</h3>
                <div className="row">
                  <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
                    <Clock size={14} /> {d.readMinutes} min read
                  </span>
                  <button className="btn-icon" aria-label="Share"><Share size={14} /></button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div style={{ padding: '100px 0', textAlign: 'center' }}>
          <p className="text-muted">No trending articles found at the moment.</p>
        </div>
      )}

      <div style={{ textAlign: 'center', marginTop: 32 }}>
        <Link to="/" className="btn btn-ghost">BACK TO HOME <ArrowRight size={14} /></Link>
      </div>
    </div>
  );
}
