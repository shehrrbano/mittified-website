import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { fetchArticles } from '../api.js';
import { ArrowRight, Clock, Eye } from '../components/icons.jsx';

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }
    setLoading(true);
    fetchArticles({ q: query })
      .then((items) => {
        setResults(items || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [query]);

  return (
    <div className="container" style={{ padding: '60px 0 100px' }}>
      <div className="section-heading" style={{ marginBottom: 40 }}>
        <h2>SEARCH RESULTS FOR: "{query}"</h2>
        <span className="rule" />
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px 0' }}>
          <p className="text-muted">Searching the news cycle...</p>
        </div>
      ) : results.length > 0 ? (
        <div className="grid-3">
          {results.map((d) => (
            <Link to={`/article/${d.slug || ''}`} key={d._id || d.slug} className="drop-card" style={{ marginBottom: 20 }}>
              <div className="img" style={{ backgroundImage: `url(${d.coverImage})`, height: 200, backgroundSize: 'cover' }}>
                <span className="badge" style={{ position: 'absolute', top: 12, left: 12 }}>{(d.category || 'NEWS').toUpperCase()}</span>
              </div>
              <div className="body" style={{ padding: 20 }}>
                <h3 style={{ fontSize: 18, marginBottom: 16 }}>{d.title}</h3>
                <div className="row" style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                  <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                    {d.views ? (
                      <><Eye size={16} /> {(d.views / 1000).toFixed(1)}k</>
                    ) : (
                      <><Clock size={16} /> {d.readMinutes || 5} min read</>
                    )}
                  </span>
                  <span className="text-green" style={{ fontWeight: 700, fontSize: 12 }}>READ MORE <ArrowRight size={14} /></span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '100px 0' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 24, marginBottom: 12 }}>NO HEADLINES FOUND.</h3>
          <p className="text-muted">We couldn't find any articles matching "{query}". Try different keywords.</p>
          <Link to="/" className="btn btn-outline-green" style={{ marginTop: 24 }}>RETURN HOME</Link>
        </div>
      )}
    </div>
  );
}
