import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchCategory } from '../api.js';
import { ArrowRight, Bolt, Flame, Search, Instagram, YouTube, Threads } from '../components/icons.jsx';

export default function Category() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    fetchCategory(slug)
      .then((res) => {
        if (!res?.category) return;
        const articles = res.articles || [];
        const feature = articles[0];
        const cards = articles.slice(1, 5).map((a) => ({
          slug: a.slug,
          tag: (a.tags?.[0] || a.category || 'NEWS').toUpperCase(),
          ago: a.publishedAt ? 'Recently' : 'Draft',
          title: a.title,
          excerpt: a.excerpt,
          image:
            a.coverImage ||
            'https://images.unsplash.com/photo-1493676304819-0d7a8d026dcf?auto=format&fit=crop&w=1200&q=80',
        }));
        setData({
          slug: res.category.slug,
          name: res.category.name.toUpperCase(),
          description: res.category.description || '',
          feature: feature
            ? {
                breaking: feature.breaking,
                category: (feature.tags?.[0] || feature.category || 'News').toUpperCase(),
                ago: feature.publishedAt ? 'Recently' : 'Draft',
                title: feature.title,
                excerpt: feature.excerpt,
                author: `By ${feature.author || 'Mittified Desk'}`,
                readMinutes: feature.readMinutes || 5,
                image:
                  feature.coverImage ||
                  'https://images.unsplash.com/photo-1493676304819-0d7a8d026dcf?auto=format&fit=crop&w=1200&q=80',
                slug: feature.slug,
              }
            : null,
          cards: cards,
          popular: [], // We'll leave this empty as we don't have popular logic yet
        });
      })
      .catch((err) => console.error('Category load error:', err))
      .finally(() => setLoading(false));
  }, [slug]);

  const filteredCards = useMemo(() => {
    if (!data?.cards) return [];
    if (!query) return data.cards;
    const q = query.toLowerCase();
    return data.cards.filter((c) => c.title.toLowerCase().includes(q));
  }, [data?.cards, query]);

  if (loading) return <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>Loading Category...</div>;
  if (!data) return <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>Category not found.</div>;

  return (
    <div className="container" style={{ paddingTop: 18 }}>
      <section className="cat-hero">
        <div className="img" style={{ backgroundImage: data.feature ? `url(${data.feature.image})` : 'none', backgroundColor: 'var(--bg-elev)' }} />
        <div className="content">
          <span className="pill pill-green" style={{ alignSelf: 'flex-start' }}>FOCUS</span>
          <h1>{data.name}</h1>
          <p>{data.description}</p>
        </div>
      </section>

      <div className="cat-layout" style={{ marginTop: 40 }}>
        <div>
          <div className="cat-grid">
            {data.feature && (
              <article className="cat-feature">
                <div className="thumb" style={{ backgroundImage: `url(${data.feature.image})` }}>
                  {data.feature.breaking && (
                    <span className="pill pill-red breaking">
                      <Bolt size={12} /> BREAKING
                    </span>
                  )}
                </div>
                <div className="body">
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <span className="pill pill-green-outline">{data.feature.category}</span>
                    <span className="text-dim" style={{ fontSize: 12 }}>{data.feature.ago}</span>
                  </div>
                  <h3>{data.feature.title}</h3>
                  <p className="excerpt">{data.feature.excerpt}</p>
                  <div className="meta-row">
                    <span>{data.feature.author}</span>
                    <span>⏱ {data.feature.readMinutes} min read</span>
                  </div>
                </div>
              </article>
            )}

            {filteredCards.map((c) => (
              <Link to={`/article/${c.slug || ''}`} key={c.slug || c.title} className="card cat-card">
                <div className="img" style={{ backgroundImage: `url(${c.image})` }}>
                  <span className="pill pill-muted">{c.tag}</span>
                </div>
                <div className="body">
                  <div className="head-row"><span className="text-dim">{c.ago}</span></div>
                  <h3>{c.title}</h3>
                  <p className="excerpt">{c.excerpt}</p>
                  <span className="read">READ FULL STORY <ArrowRight size={12} /></span>
                </div>
              </Link>
            ))}

            {!data.feature && filteredCards.length === 0 && (
              <p className="text-muted" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '60px 0' }}>
                No articles found in this category.
              </p>
            )}
          </div>
        </div>

        <aside className="sidebar">
          {data.popular.length > 0 && (
            <div className="side-card">
              <h4 style={{ borderLeft: '3px solid var(--green)', paddingLeft: 10 }}>POPULAR IN {data.name}</h4>
              <div className="popular-list">
                {data.popular.map((p) => (
                  <div className="row" key={p.num}>
                    <div className="num">{p.num}</div>
                    <div>
                      <strong>{p.title}</strong>
                      <div className="views">{p.meta}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="side-card connect-card">
            <h4>SPONSORSHIPS.</h4>
            <p>For brand partnerships and collaborations, reach out to us on our socials.</p>
            <div className="social-row" style={{ marginTop: 24 }}>
              <a href="https://instagram.com/mittified" target="_blank" rel="noreferrer" className="btn-icon">
                <Instagram size={28} />
              </a>
              <a href="https://youtube.com/@mittifiedofficial?si=Ib_aXCrNq8r0izAx" target="_blank" rel="noreferrer" className="btn-icon">
                <YouTube size={28} />
              </a>
              <a href="https://www.threads.net/@mittified" target="_blank" rel="noreferrer" className="btn-icon">
                <Threads size={28} />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
