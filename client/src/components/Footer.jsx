import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Share, Comment, Globe, Instagram, YouTube, Threads } from './icons.jsx';
import { fetchCategories } from '../api.js';

export default function Footer() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCategories().then(setCategories).catch(() => {});
  }, []);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-sec">
            <Link to="/" className="brand" style={{ display: 'inline-block', marginBottom: 24, fontSize: 24 }}><img src="/logo.png" alt="Mittified" style={{ height: '96px' }} /></Link>
            <p>
              Cutting through the noise. We bring you the pulse of the street and the polish
              of the newsroom. High-Energy Journalism for a fast-moving world.
            </p>
            <div className="social-row" style={{ marginTop: 32 }}>
              <a href="https://instagram.com/mittified" target="_blank" rel="noreferrer" className="btn-icon" aria-label="Instagram"><Instagram size={24} /></a>
              <a href="https://youtube.com/@mittifiedofficial?si=Ib_aXCrNq8r0izAx" target="_blank" rel="noreferrer" className="btn-icon" aria-label="YouTube"><YouTube size={24} /></a>
              <a href="https://www.threads.net/@mittified" target="_blank" rel="noreferrer" className="btn-icon" aria-label="Threads"><Threads size={24} /></a>
            </div>
          </div>

          <div className="footer-links-grid">
            <div>
              <h4>QUICK LINKS</h4>
              <Link to="/">HOME</Link>
              <Link to="/trending">TRENDING</Link>
              <Link to="/search">SEARCH</Link>
            </div>
            <div>
              <h4>CATEGORIES</h4>
              {categories.slice(0, 5).map(cat => (
                <Link key={cat._id} to={`/category/${cat.slug}`}>{cat.name.toUpperCase()}</Link>
              ))}
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 MITTIFIED, PAKISTAN'S FIRST INDEPENDENT NEWS CHANNEL</span>
        </div>
      </div>
    </footer>
  );
}
