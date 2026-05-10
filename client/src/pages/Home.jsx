import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchArticles, subscribe } from '../api.js';
import { getReadProgress } from '../hooks/useReadTracker';
import { ProgressBar, ReadBadge } from '../components/ReadProgress';
import { formatTimeAgo, formatViews } from '../utils/formatters.js';
import { ArrowRight, Clock, Eye, Share, Instagram, YouTube, Threads, Sparkles } from '../components/icons.jsx';

export default function Home() {
  const [hero, setHero] = useState(null);
  const [trending, setTrending] = useState([]);
  const [drop, setDrop] = useState([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [subStatus, setSubStatus] = useState(null); // 'idle', 'busy', 'success', 'error'

  useEffect(() => {
    setLoading(true);
    Promise.all([
      // Fetch Breaking article for Hero
      fetchArticles({ breaking: true, limit: 1 }),
      // Fetch Trending articles (Top viewed)
      fetchArticles({ trending: true, limit: 3 }),
      // Fetch Latest Drop articles
      fetchArticles({ status: 'published', limit: 3 }),
    ])
      .then(([heroItems, trendingItems, dropItems]) => {
        if (heroItems?.[0]) setHero(heroItems[0]);
        if (Array.isArray(trendingItems)) {
          setTrending(
            trendingItems.map((it) => ({
              ...it,
              category: (it.category || '').toUpperCase(),
              ago: formatTimeAgo(it.publishedAt),
            }))
          );
        }
        if (Array.isArray(dropItems)) {
          setDrop(
            dropItems.map((it) => ({
              ...it,
              category: (it.category || 'NEWS').toUpperCase(),
              viewsLabel: formatViews(it.views),
            }))
          );
        }
      })
      .catch((err) => console.error('Home load error:', err))
      .finally(() => setLoading(false));
  }, []);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    setSubStatus('busy');
    try {
      await subscribe(email);
      setSubStatus('success');
      setEmail('');
    } catch (err) {
      setSubStatus('error');
    }
  };

  const getCatColor = (cat) => {
    const c = cat?.toLowerCase();
    if (c === 'politics') return 'var(--green)';
    if (c === 'cricket' || c === 'sports') return 'var(--red)';
    if (c === 'culture' || c === 'tech') return 'var(--yellow)';
    return 'var(--green)';
  };

  const handleShare = (e, article) => {
    e.preventDefault();
    if (navigator.share) {
      navigator.share({
        title: article.title,
        text: article.excerpt,
        url: `${window.location.origin}/article/${article.slug}`,
      }).catch(() => {});
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`${window.location.origin}/article/${article.slug}`);
      alert('Link copied to clipboard!');
    }
  };

  if (loading) return <div style={{ padding: '100px 0', textAlign: 'center' }}>Loading Mittified...</div>;

  return (
    <>
      {hero && (
        <section className="hero">
          <div className="hero-img" style={{ backgroundImage: `url(${hero.coverImage})` }} />
          <div className="hero-shade" />
          <div className="container hero-inner">
            {hero.breaking && (
              <div style={{ marginBottom: 16 }}>
                <span className="pill pill-red" style={{ borderRadius: 2, padding: '4px 8px', fontWeight: 900, fontSize: 10 }}>BREAKING</span>
              </div>
            )}
            <h1 className="hero-title">{hero.title}</h1>
            <div className="hero-meta">
              <Link className="read-more" to={`/article/${hero.slug || ''}`} style={{ padding: '12px 24px' }}>
                READ MORE <ArrowRight size={18} />
              </Link>
              <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                <Clock size={16} /> {hero.readMinutes || 5} min read
              </span>
            </div>
          </div>
        </section>
      )}

      {trending.length > 0 && (
        <section className="trending-now">
          <div className="container">
            <div className="section-heading">
              <h2>TRENDING NOW</h2>
              <span className="rule" />
            </div>
            <div className="grid-3">
              {trending.map((t) => (
                <Link 
                  to={`/article/${t.slug || ''}`} 
                  key={t.slug || t.title} 
                  className="trending-card"
                  style={{ borderLeftColor: getCatColor(t.category) }}
                >
                  <div>
                    <div className="cat" style={{ color: getCatColor(t.category) }}>{t.category}</div>
                    <h3>{t.title}</h3>
                  </div>
                  <div className="meta">
                    <span>{t.ago}</span> &nbsp;•&nbsp; <span>By {t.author}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {drop.length > 0 && (
        <section className="latest-drop">
          <div className="container">
            <div className="section-heading">
              <h2>THE LATEST DROP</h2>
              <span className="rule" />
              <Link to="/trending" className="view-all">VIEW ALL <ArrowRight size={14} /></Link>
            </div>
            <div className="grid-3">
              {drop.map((d) => {
                const progressData = getReadProgress(d.slug);
                return (
                  <Link to={`/article/${d.slug || ''}`} key={d.slug || d.title} className="drop-card">
                    <div className="img" style={{ backgroundImage: `url(${d.coverImage})`, position: 'relative' }}>
                      <span className="badge">{d.category}</span>
                      <ReadBadge isRead={progressData.isRead} />
                      <ProgressBar progress={progressData.progress} variant="thin" />
                    </div>
                    <div className="body">
                      <h3>{d.title}</h3>
                      <div className="row">
                        <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                          {d.viewsLabel ? (
                            <><Eye size={16} /> {d.viewsLabel}</>
                          ) : (
                            <><Clock size={16} /> {d.readMinutes} min read</>
                          )}
                        </span>
                        <button 
                          className="btn-icon" 
                          aria-label="Share" 
                          onClick={(e) => handleShare(e, d)}
                        >
                          <Share size={18} />
                        </button>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="newsletter-band">
        <div className="container">
          <div className="inner">
            <h3 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
              <Sparkles size={20} /> PARTNER WITH MITTIFIED.
            </h3>
            <p>Reach our audience with targeted, high-energy brand placements.</p>
            <div className="social-row" style={{ justifyContent: 'center', marginTop: 24 }}>
              <a href="https://instagram.com/mittified" target="_blank" rel="noreferrer" className="btn-icon">
                <Instagram size={32} />
              </a>
              <a href="https://youtube.com/@mittifiedofficial?si=Ib_aXCrNq8r0izAx" target="_blank" rel="noreferrer" className="btn-icon">
                <YouTube size={32} />
              </a>
              <a href="https://www.threads.net/@mittified" target="_blank" rel="noreferrer" className="btn-icon">
                <Threads size={32} />
              </a>
            </div>
          </div>
        </div>
      </section>
      </>
      );
      }
