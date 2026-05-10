import { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';
import { Moon, Sun, Search, Chevron, Menu } from './icons.jsx';
import { fetchCategories } from '../api.js';

export default function Header() {
  const { theme, toggle } = useTheme();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [categories, setCategories] = useState([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const closeTimer = useRef(null);

  useEffect(() => {
    fetchCategories().then(setCategories).catch(() => {});
    return () => { if (closeTimer.current) clearTimeout(closeTimer.current); };
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const handleMouseEnter = () => {
    if (window.innerWidth <= 760) return;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setIsDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    if (window.innerWidth <= 760) return;
    closeTimer.current = setTimeout(() => {
      setIsDropdownOpen(false);
    }, 300);
  };

  const toggleDropdown = (e) => {
    e.preventDefault();
    setIsDropdownOpen(!isDropdownOpen);
  };

  const isCategoriesArea = pathname.startsWith('/category') || pathname.startsWith('/article');

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm('');
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link to="/" className="brand"><img src="/logo.png" alt="Mittified" style={{ height: '64px' }} /></Link>

        {/* Desktop Nav */}
        <nav className="nav-primary desktop-only" aria-label="Primary">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            HOME
          </NavLink>
          <div 
            className="nav-item-dropdown"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button
              className={`nav-btn ${isCategoriesArea ? 'active' : ''}`}
              onClick={toggleDropdown}
              aria-haspopup="true"
              aria-expanded={isDropdownOpen}
              style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}
            >
              CATEGORIES <Chevron size={12} style={{ transform: `rotate(${isDropdownOpen ? 180 : 0}deg)`, transition: 'transform 0.3s ease' }} />
            </button>
            {isDropdownOpen && (
              <div className="dropdown-menu">
                {categories.map((cat) => (
                  <Link 
                    key={cat._id} 
                    to={`/category/${cat.slug}`} 
                    className="dropdown-item"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    {cat.name.toUpperCase()}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <NavLink to="/trending" className={({ isActive }) => (isActive ? 'active' : '')}>
            TRENDING
          </NavLink>
        </nav>

        <div className="header-actions">
          <div className="header-search desktop-only">
            <span className="icon-search"><Search size={16} /></span>
            <input 
              className="input input-search" 
              placeholder="Search..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={handleSearch}
            />
          </div>
          <button
            className="btn-icon mobile-only"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          </div>
          </div>
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay">
          <div className="mobile-menu-content">
            <div className="mobile-search">
              <span className="icon-search"><Search size={18} /></span>
              <input 
                className="input input-search" 
                placeholder="Search news..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleSearch}
                autoFocus
              />
            </div>
            <nav className="mobile-nav">
              <NavLink to="/" end>HOME</NavLink>
              <NavLink to="/trending">TRENDING</NavLink>
              <div className="mobile-cat-header">CATEGORIES</div>
              <div className="mobile-cat-grid">
                {categories.map((cat) => (
                  <Link key={cat._id} to={`/category/${cat.slug}`} className="mobile-cat-item">
                    {cat.name}
                  </Link>
                ))}
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
