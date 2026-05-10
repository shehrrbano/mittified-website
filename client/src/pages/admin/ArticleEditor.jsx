import { useEffect, useState, useRef } from 'react';
import { Link, NavLink, useNavigate, useParams } from 'react-router-dom';
import {
  Search,
  Bell,
  Comment,
  User,
  Sparkles,
  Bold,
  Italic,
  LinkIcon,
  Image,
  CloudUp,
  FolderTag,
  SlidersH,
  Plus,
  Pencil,
  Dashboard,
  FileEdit,
  ChartBars,
  Settings,
} from '../../components/icons.jsx';
import { adminCreateArticle, adminUpdateArticle, fetchArticleById } from '../../api.js';
import { useAuth } from '../../context/AuthContext.jsx';

export default function ArticleEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { signOut } = useAuth();
  
  const handleSearch = (e) => {
    if (e.key === 'Enter' && e.target.value.trim()) {
      navigate(`/admin/content?q=${encodeURIComponent(e.target.value.trim())}`);
    }
  };

  const handleLogout = () => {
    signOut();
    navigate('/admin/login', { replace: true });
  };

  const [draft, setDraft] = useState({
    title: '',
    body: '',
    status: 'draft',
    schedule: '',
    categories: [],
    coverImage: '',
    videoPoster: '',
    quote: { text: '', cite: '' },
    author: '',
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const textareaRef = useRef(null);

  const insertFormat = (startTag, endTag = '') => {
    if (!textareaRef.current) return;
    const el = textareaRef.current;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const text = draft.body;
    const before = text.substring(0, start);
    const selected = text.substring(start, end);
    const after = text.substring(end, text.length);
    
    // If it's a link or image and no text selected, we can prompt or just put placeholder
    let innerText = selected;
    if (!selected && startTag.includes('href')) innerText = 'link text';
    
    const newBody = before + startTag + innerText + endTag + after;
    update('body', newBody);
    
    // Reset focus and selection
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + startTag.length, start + startTag.length + innerText.length);
    }, 0);
  };

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetchArticleById(id)
      .then((a) => {
        setDraft({
          title: a.title || '',
          body: a.body || '',
          status: a.status || 'draft',
          schedule: a.publishAt ? new Date(a.publishAt).toLocaleString() : '',
          categories: a.tags || [],
          coverImage: a.coverImage || '',
          videoPoster: a.videoPoster || '',
          quote: a.quote || { text: '', cite: '' },
          author: a.author || '',
        });
      })
      .catch((err) => console.error('Load error:', err))
      .finally(() => setLoading(false));
  }, [id]);

  const update = (k, v) => setDraft((d) => ({ ...d, [k]: v }));
  const updateQuote = (k, v) => setDraft((d) => ({ ...d, quote: { ...d.quote, [k]: v } }));

  const persist = async (status) => {
    if (!draft.title || !draft.title.trim()) {
      alert('Please enter an article title before saving.');
      return;
    }
    setSaving(true);
    const payload = {
      title: draft.title,
      body: draft.body,
      status,
      category: (draft.categories[0] || 'general').toLowerCase(),
      tags: draft.categories,
      coverImage: draft.coverImage,
      videoPoster: draft.videoPoster,
      quote: draft.quote,
      author: draft.author,
    };
    try {
      if (id) await adminUpdateArticle(id, payload);
      else await adminCreateArticle(payload);
      navigate('/admin/content');
    } catch (err) {
      console.error('Save error:', err);
      alert('Failed to save article');
    } finally {
      setSaving(false);
    }
  };

  const aiBeautify = () => {
    if (!draft.body) {
      alert('Please write some content first so AI can beautify it.');
      return;
    }
    const sentences = draft.body.match(/[^.!?]+[.!?]+/g) || [draft.body];
    if (sentences.length > 0) {
      // Intelligently pick a compelling sentence (e.g., middle of the text, good length)
      const candidates = sentences.filter(s => s.length > 40 && s.length < 120);
      const quoteText = candidates.length > 0 ? candidates[Math.floor(candidates.length / 2)].trim() : sentences[0].trim();
      
      // Replace the plain sentence in the body with a blockquote
      const newBody = draft.body.replace(quoteText, `<blockquote>${quoteText}</blockquote>`);
      update('body', newBody);
    }
  };

  if (loading) return <div className="admin-main"><p>Loading editor...</p></div>;

  return (
    <div>
      <div className="editor-topbar">
        <Link to="/" className="brand"><img src="/logo.png" alt="Mittified" style={{ height: '64px' }} /></Link>
        <div className="search">
          <span className="icon-search" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-faint)' }}>
            <Search size={16} />
          </span>
          <input 
            placeholder="Search..." 
            onKeyDown={handleSearch}
          />
        </div>
        <div className="actions">
          <button className="btn-icon" aria-label="Notifications"><Bell size={18} /></button>
          <button className="btn-icon" aria-label="Messages"><Comment size={18} /></button>
          <button className="btn-icon" aria-label="Account" onClick={handleLogout}><User size={18} /></button>
        </div>
      </div>

      <div className="editor-shell">
        <aside className="admin-side" style={{ position: 'sticky' }}>
          <div style={{ paddingBottom: 22, borderBottom: '1px solid var(--border-soft)' }}>
            <Link to="/" className="brand"><img src="/logo.png" alt="Mittified" style={{ height: '64px' }} /></Link>
            <div className="sub">ADMIN HUB</div>
          </div>
          <nav className="admin-nav" aria-label="Admin">
            <NavLink to="/admin" end>
              <Dashboard size={18} /> Dashboard
            </NavLink>
            <NavLink to="/admin/content" className={({ isActive }) => isActive ? 'active' : ''}>
              <FileEdit size={18} /> Content Manager
            </NavLink>
            <NavLink to="/admin/analytics">
              <ChartBars size={18} /> Analytics
            </NavLink>
            <NavLink to="/admin/settings">
              <Settings size={18} /> Settings
            </NavLink>
          </nav>
        </aside>

        <div className="editor-canvas">
          <div className="editor-grid">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <input
                  className="editor-title"
                  value={draft.title}
                  onChange={(e) => update('title', e.target.value)}
                  placeholder="Article Title..."
                />
                <div style={{ marginLeft: 'auto', display: 'flex', gap: 10 }}>
                  <button className="btn btn-outline-green" disabled={saving} onClick={() => persist('draft')}>
                    {saving ? 'Saving...' : 'Save Draft'}
                  </button>
                  <button className="btn btn-primary" disabled={saving} onClick={() => persist('published')}>
                    {saving ? 'Publishing...' : 'Publish'}
                  </button>
                </div>
              </div>

              <div className="editor-toolbar">
                <button className="tool" aria-label="Bold" onClick={() => insertFormat('<b>', '</b>')}><Bold size={14} /></button>
                <button className="tool" aria-label="Italic" onClick={() => insertFormat('<i>', '</i>')}><Italic size={14} /></button>
                <span style={{ width: 1, height: 20, background: 'var(--border)' }} />
                <button className="tool" aria-label="Link" onClick={() => {
                  const url = prompt('Enter URL:');
                  if (url) insertFormat(`<a href="${url}" target="_blank" rel="noreferrer">`, '</a>');
                }}><LinkIcon size={14} /></button>
                <button className="tool" aria-label="Image" onClick={() => {
                  const url = prompt('Enter Image URL:');
                  if (url) insertFormat(`<img src="${url}" alt="`, '" />');
                }}><Image size={14} /></button>
                <button className="ai-expand" onClick={aiBeautify}>
                  <Sparkles size={12} /> AI Beautify
                </button>
              </div>
              <textarea
                ref={textareaRef}
                className="editor-textarea"
                value={draft.body}
                onChange={(e) => update('body', e.target.value)}
                placeholder="Start writing…"
              />
            </div>

            <aside>
              <div className="side-panel">
                <h4><SlidersH size={14} /> PUBLISH SETTINGS</h4>
                <label>Status</label>
                <select className="select" value={draft.status} onChange={(e) => update('status', e.target.value)}>
                  <option value="draft">Draft</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="published">Published</option>
                </select>
                <div style={{ height: 12 }} />
                <label>Author</label>
                <input
                  className="input"
                  value={draft.author}
                  onChange={(e) => update('author', e.target.value)}
                  placeholder="Author name..."
                />
              </div>

              <div className="side-panel">
                <h4><Image size={14} /> FEATURED IMAGE</h4>
                <label>Main Cover URL</label>
                <input
                  className="input"
                  value={draft.coverImage}
                  onChange={(e) => update('coverImage', e.target.value)}
                  placeholder="https://..."
                />
                <div style={{ height: 12 }} />
                <label>Video Poster URL (Optional)</label>
                <input
                  className="input"
                  value={draft.videoPoster}
                  onChange={(e) => update('videoPoster', e.target.value)}
                  placeholder="https://..."
                />
                <div style={{ marginTop: 12 }}>
                  {draft.coverImage && (
                    <img src={draft.coverImage} alt="Preview" style={{ width: '100%', borderRadius: 8 }} />
                  )}
                </div>
              </div>

              <div className="side-panel">
                <h4><Comment size={14} /> PULL QUOTE</h4>
                <label>Quote Text</label>
                <textarea
                  className="input"
                  style={{ height: 80, resize: 'none' }}
                  value={draft.quote.text}
                  onChange={(e) => updateQuote('text', e.target.value)}
                  placeholder="He said something important..."
                />
                <div style={{ height: 12 }} />
                <label>Citation</label>
                <input
                  className="input"
                  value={draft.quote.cite}
                  onChange={(e) => updateQuote('cite', e.target.value)}
                  placeholder="Name, Role"
                />
              </div>

              <div className="side-panel">
                <h4><FolderTag size={14} /> CATEGORIES</h4>
                <div className="tag-row">
                  {draft.categories.map((c) => (
                    <span key={c} className="tag-pill selected" onClick={() => update('categories', draft.categories.filter(x => x !== c))}>{c} ✕</span>
                  ))}
                  {['Tech', 'Culture', 'Politics', 'Sports', 'Celebrities'].filter(s => !draft.categories.includes(s)).map((s) => (
                    <button
                      key={s}
                      className="tag-pill"
                      onClick={() => update('categories', Array.from(new Set([...draft.categories, s])))}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
