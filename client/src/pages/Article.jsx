import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchArticleBySlug } from '../api.js';
import { formatViews } from '../utils/formatters.js';
import { useReadTracker } from '../hooks/useReadTracker';
import { ProgressBar } from '../components/ReadProgress';
import {
  Calendar,
  Clock,
  Eye,
  User,
  Share,
  Bookmark,
  Comment,
  Sparkles,
  Flame,
  Chevron,
  Instagram,
  YouTube,
  Threads,
} from '../components/icons.jsx';

function paragraphsFrom(body) {
  if (!body) return [];
  if (Array.isArray(body)) return body;
  return String(body).split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
}

export default function Article() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const { progress } = useReadTracker(article);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    fetchArticleBySlug(slug)
      .then((a) => {
        if (!a) return;
        setArticle({
          ...a,
          categoryLabel: (a.category || 'general').replace(/^./, (c) => c.toUpperCase()),
          publishedAtLabel: a.publishedAt
            ? new Date(a.publishedAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: '2-digit' })
            : '',
          viewsLabel: formatViews(a.views),
          summary: a.summary || '',
          quote: null,
          bodyAfter: [],
          videoPoster: null,
          trendingNow: [], // We'll fetch this if needed or keep it empty
          caption: '',
        });
      })
      .catch((err) => console.error('Article load error:', err))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>Loading Article...</div>;
  if (!article) return <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>Article not found.</div>;

  const bodyParagraphs = paragraphsFrom(article.body || '');
  const afterQuote = article.bodyAfter || [];

  return (
    <div className="container article-layout">
      <article>
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">HOME</Link>
          <span className="sep"><Chevron size={12} /></span>
          <Link to={`/category/${article.category || 'tech'}`}>CATEGORIES</Link>
          <span className="sep"><Chevron size={12} /></span>
          <span>{(article.categoryLabel || 'GENERAL').toUpperCase()}</span>
        </nav>

        <div className="article-cover" style={{ position: 'relative' }}>
          <img src={article.coverImage} alt="" />
          <ProgressBar progress={progress} />
          <div className="caption">{article.caption || ''}</div>
        </div>

        <div className="article-pills">
          <span className="pill pill-muted">{(article.categoryLabel || 'GENERAL').toUpperCase()}</span>
          {article.trending && <span className="pill pill-red">TRENDING</span>}
        </div>

        <h1 className="article-title">{article.title}</h1>

        <div className="article-meta">
          <span className="article-meta-item"><User size={14} /> {article.author}</span>
          <span className="article-meta-item"><Calendar size={14} /> {article.publishedAtLabel}</span>
          <span className="article-meta-item"><Clock size={14} /> {article.readMinutes} min read</span>
          <span className="article-meta-item"><Eye size={14} /> {article.viewsLabel} Views</span>
        </div>

        <div className="article-body-grid">
          <div className="article-body">
            {article.summary && (
              <div className="ai-summary">
                <span className="label"><Sparkles size={12} /> AI SUMMARY</span>
                <p>{article.summary}</p>
              </div>
            )}

            {bodyParagraphs.map((p, i) => <p key={i} dangerouslySetInnerHTML={{ __html: p }} />)}

            {article.quote && (
              <blockquote>
                "{article.quote.text}"
                <span className="cite">— {article.quote.cite}</span>
              </blockquote>
            )}

            {article.videoPoster && (
              <div className="video-block" style={{ backgroundImage: `url(${article.videoPoster})` }}>
                <div className="play"><span>▶</span></div>
              </div>
            )}

            {(article.bodyAfter || []).map((p, i) => <p key={i} dangerouslySetInnerHTML={{ __html: p }} />)}

            <div className="tags-row">
              {(article.tags || []).map((t) => (
                <span className="tag" key={t}>{String(t).startsWith('#') ? t : `#${t}`}</span>
              ))}
            </div>
          </div>
        </div>
      </article>

      <aside className="sidebar">
        {article.trendingNow && article.trendingNow.length > 0 && (
          <div className="side-card">
            <h4><Flame size={18} className="text-green" /> Trending Now</h4>
            <div className="trending-list">
              {article.trendingNow.map((t) => (
                <div className="row" key={t.num}>
                  <div className="num">{t.num}</div>
                  <div>
                    <strong>{t.title}</strong>
                    <div className="meta">{t.meta}</div>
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
  );
}
