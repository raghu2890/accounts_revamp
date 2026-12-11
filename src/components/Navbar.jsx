import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, Calendar, ArrowRight } from 'lucide-react';

const SOLUTION_LINKS = [
  { label: 'Solopreneur', to: '/solopreneur', desc: 'Solo founders & freelancers' },
  { label: 'Small Business', to: '/smallBusiness', desc: 'Growing GST-registered teams' },
  { label: 'Mid Size Business', to: '/midsizeBusiness', desc: 'Multi-company & AI OCR scale' },
  { label: 'Accountant', to: '/accountant', desc: 'Dedicated CA & bookkeeper seat' },
];

export default function Navbar({ onOpenSchedule }) {
  const [solutionOpen, setSolutionOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setSolutionOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setSolutionOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogoClick = () => {
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" onClick={handleLogoClick} className="navbar-logo" aria-label="AFBEX Accounts Home">
          <img src="/assets/Afbex_accounts.png" alt="AFBEX Accounts by Afucent Technologies" />
        </Link>

        <nav className="navbar-links" aria-label="Primary Navigation">
          <div className="dropdown-wrap" ref={dropdownRef}>
            <button
              type="button"
              className={`nav-link ${
                SOLUTION_LINKS.some((s) => s.to === location.pathname) ? 'nav-link--active' : ''
              }`}
              onClick={() => setSolutionOpen((prev) => !prev)}
              aria-expanded={solutionOpen}
            >
              Solution <ChevronDown size={15} />
            </button>
            {solutionOpen && (
              <div className="dropdown-menu" role="menu">
                {SOLUTION_LINKS.map((item) => (
                  <Link key={item.to} to={item.to} className="dropdown-item" role="menuitem">
                    <div>
                      <div style={{ fontWeight: 600 }}>{item.label}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{item.desc}</div>
                    </div>
                    <ArrowRight size={14} />
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/pricing"
            className={`nav-link ${location.pathname === '/pricing' ? 'nav-link--active' : ''}`}
          >
            Pricing
          </Link>

          <Link
            to="/partner"
            className={`nav-link ${location.pathname === '/partner' ? 'nav-link--active' : ''}`}
          >
            Partner with us
          </Link>

          <Link
            to="/faq"
            className={`nav-link ${location.pathname === '/faq' ? 'nav-link--active' : ''}`}
          >
            FAQ
          </Link>

          <Link
            to="/app-preview"
            className={`nav-link ${location.pathname === '/app-preview' ? 'nav-link--active' : ''}`}
          >
            Product Tour
          </Link>
        </nav>

        <div className="navbar-actions">
          <Link to="/signin" className="nav-link" style={{ fontWeight: 600 }}>
            Sign In
          </Link>
          <button type="button" className="btn-navy-pill" onClick={onOpenSchedule}>
            <Calendar size={15} />
            Schedule a call
          </button>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label="Open menu"
          onClick={() => setMobileOpen(true)}
        >
          <Menu size={24} />
        </button>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer-backdrop" onClick={() => setMobileOpen(false)}>
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <img src="/assets/Afbex_accounts.png" alt="AFBEX Accounts" style={{ height: 32 }} />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
              >
                <X size={22} />
              </button>
            </div>

            <div style={{ borderTop: '1px solid #ECEFF4', paddingTop: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 8 }}>
                SOLUTIONS
              </div>
              {SOLUTION_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  style={{ display: 'block', padding: '8px 4px', fontWeight: 500, color: 'var(--text-heading)' }}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div style={{ borderTop: '1px solid #ECEFF4', paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <Link to="/pricing" style={{ padding: '6px 4px', fontWeight: 600 }}>
                Pricing
              </Link>
              <Link to="/partner" style={{ padding: '6px 4px', fontWeight: 600 }}>
                Partner with us
              </Link>
              <Link to="/faq" style={{ padding: '6px 4px', fontWeight: 600 }}>
                FAQ
              </Link>
              <Link to="/app-preview" style={{ padding: '6px 4px', fontWeight: 600 }}>
                Product Tour
              </Link>
            </div>

            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Link
                to="/signin"
                style={{
                  backgroundColor: 'var(--green-mobile-signin)',
                  color: '#FFFFFF',
                  fontWeight: 600,
                  textAlign: 'center',
                  padding: '10px 16px',
                  borderRadius: 20,
                }}
              >
                Sign in
              </Link>
              <button type="button" className="btn-navy-pill" onClick={onOpenSchedule}>
                Schedule a call
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
