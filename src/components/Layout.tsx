import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import asiliLogo from '../assets/asili-logo.png';
import { CAMPAIGNS } from '../data/campaigns';
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../data/shared';
import {
  ArrowRightIcon,
  ChevronDownIcon,
  CloseIcon,
  StarIcon,
  WhatsAppIcon,
} from './Icons';

interface LayoutProps {
  children: ReactNode;
  isHub?: boolean;
  campaignLabel?: string;
}

export function Layout({ children, isHub = false, campaignLabel }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  const year = new Date().getFullYear();

  const whatsappHref = buildWhatsAppUrl(
    campaignLabel
      ? `Hello ASILI, I would like to plan a ${campaignLabel} in Tanzania.`
      : 'Hello ASILI, I would like to plan a Tanzania safari.'
  );

  const wildlifeLinks = CAMPAIGNS.filter((c) => c.hubCategory === 'Wildlife Safaris');
  const luxuryAndGroupLinks = CAMPAIGNS.filter(
    (c) => c.hubCategory === 'Luxury & Honeymoon' || c.hubCategory === 'Family & Group'
  );
  const mountainBeachLinks = CAMPAIGNS.filter(
    (c) => c.hubCategory === 'Kilimanjaro & Zanzibar'
  );

  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <div className="topline topline-modern">
        <div className="wrap topline-inner">
          <a href="#reviews" className="topline-rating">
            <span className="topline-stars" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} width={12} height={12} />
              ))}
            </span>
            <span>Guest reviews · Local Arusha safari specialists</span>
          </a>

          <div className="topline-right">
            <span>24h tailored proposals</span>
            <span className="topline-sep" aria-hidden="true">
              ·
            </span>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="topline-wa"
            >
              <WhatsAppIcon width={13} height={13} />
              {WHATSAPP_DISPLAY}
            </a>
          </div>
        </div>
      </div>

      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
        <div className="wrap nav nav-modern">
          <Link className="brand-logo-link" to="/" onClick={() => setMenuOpen(false)}>
            <span className="brand-logo-plate">
              <img
                src={asiliLogo}
                alt="I Love ASILI — Explore Tanzania with Local Experts"
                className="brand-logo-img"
              />
            </span>
          </Link>

          <nav className="nav-pill" aria-label="Primary navigation">
            <div className="nav-dropdown" ref={dropdownRef}>
              <button
                type="button"
                className={`nav-pill-link nav-dropdown-trigger ${dropdownOpen ? 'active' : ''}`}
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen((prev) => !prev)}
              >
                Experiences
                <ChevronDownIcon className="nav-chevron" />
              </button>

              {dropdownOpen && (
                <div className="nav-dropdown-menu" role="menu">
                  <div className="nav-dropdown-grid">
                    <div className="nav-dropdown-col">
                      <span className="nav-dropdown-title">Wildlife safaris</span>
                      <Link to="/" role="menuitem" onClick={() => setDropdownOpen(false)}>
                        All {CAMPAIGNS.length} experiences
                      </Link>
                      {wildlifeLinks.map((camp) => (
                        <Link
                          key={camp.slug}
                          to={`/${camp.slug}`}
                          role="menuitem"
                          onClick={() => setDropdownOpen(false)}
                        >
                          {camp.shortLabel}
                        </Link>
                      ))}
                    </div>
                    <div className="nav-dropdown-col">
                      <span className="nav-dropdown-title">Luxury, family &amp; group</span>
                      {luxuryAndGroupLinks.map((camp) => (
                        <Link
                          key={camp.slug}
                          to={`/${camp.slug}`}
                          role="menuitem"
                          onClick={() => setDropdownOpen(false)}
                        >
                          {camp.shortLabel}
                        </Link>
                      ))}
                    </div>
                    <div className="nav-dropdown-col">
                      <span className="nav-dropdown-title">Mountain &amp; beach</span>
                      {mountainBeachLinks.map((camp) => (
                        <Link
                          key={camp.slug}
                          to={`/${camp.slug}`}
                          role="menuitem"
                          onClick={() => setDropdownOpen(false)}
                        >
                          {camp.shortLabel}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {!isHub && (
              <Link className="nav-pill-link" to="/">
                All safaris
              </Link>
            )}
            <a className="nav-pill-link" href="#destinations">
              Destinations
            </a>
            <a className="nav-pill-link" href="#packages">
              Packages
            </a>
            <a className="nav-pill-link" href="#reviews">
              Reviews
            </a>
            <a className="nav-pill-link" href="#why-asili">
              Why ASILI
            </a>
          </nav>

          <div className="nav-cta-group">
            <a
              className="nav-wa-chip"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              title="Chat on WhatsApp"
            >
              <WhatsAppIcon width={18} height={18} />
            </a>
            <a className="navbtn navbtn-modern" href="#enquiry">
              Plan your safari
              <ArrowRightIcon width={14} height={14} />
            </a>
          </div>

          <div className="nav-mobile-actions">
            <a className="navbtn navbtn-modern" href="#enquiry">
              Plan safari
            </a>
            <button
              type="button"
              className={`hamburger ${menuOpen ? 'open' : ''}`}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <button
            type="button"
            className="mobile-drawer-close"
            aria-label="Close navigation menu"
            onClick={() => setMenuOpen(false)}
          >
            <CloseIcon />
          </button>
          <Link to="/" onClick={() => setMenuOpen(false)}>
            All {CAMPAIGNS.length} experiences
          </Link>
          <a href="#destinations" onClick={() => setMenuOpen(false)}>
            Destinations
          </a>
          <a href="#packages" onClick={() => setMenuOpen(false)}>
            Packages
          </a>
          <a href="#reviews" onClick={() => setMenuOpen(false)}>
            Guest reviews
          </a>
          <a href="#why-asili" onClick={() => setMenuOpen(false)}>
            Why ASILI
          </a>
          <a
            className="btn mobile-drawer-cta"
            href="#enquiry"
            onClick={() => setMenuOpen(false)}
          >
            Plan your safari
            <ArrowRightIcon />
          </a>
          <a
            className="footer-wa-btn"
            style={{ justifyContent: 'center', marginTop: 6 }}
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            <WhatsAppIcon width={18} height={18} />
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
        </div>
      )}

      <main>{children}</main>

      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo-plate">
              <img
                src={asiliLogo}
                alt="I Love ASILI — Explore Tanzania with Local Experts"
                className="footer-logo-img"
              />
            </Link>
            <p>
              Local safari specialists based in Arusha, Tanzania. Tailor-made wildlife
              safaris, Kilimanjaro climbs, and Zanzibar beach holidays.
            </p>
            <a
              className="footer-wa-btn"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon width={18} height={18} />
              Prefer WhatsApp? Chat with our team
            </a>
          </div>

          <div className="footer-col">
            <h4>Wildlife safaris</h4>
            <ul>
              <li>
                <Link to="/">All Tanzania experiences</Link>
              </li>
              {wildlifeLinks.map((camp) => (
                <li key={camp.slug}>
                  <Link to={`/${camp.slug}`}>{camp.shortLabel}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Luxury, family &amp; group</h4>
            <ul>
              {luxuryAndGroupLinks.map((camp) => (
                <li key={camp.slug}>
                  <Link to={`/${camp.slug}`}>{camp.shortLabel}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Mountain &amp; beach</h4>
            <ul>
              {mountainBeachLinks.map((camp) => (
                <li key={camp.slug}>
                  <Link to={`/${camp.slug}`}>{camp.shortLabel}</Link>
                </li>
              ))}
            </ul>
            <h4 className="footer-subhead">On this page</h4>
            <ul>
              <li>
                <a href="#destinations">Destinations</a>
              </li>
              <li>
                <a href="#packages">Packages &amp; guide prices</a>
              </li>
              <li>
                <a href="#reviews">Guest reviews</a>
              </li>
              <li>
                <a href="#enquiry">Request a proposal</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="wrap footer-bottom">
          <span>
            © {year} ASILI Tanzania Safaris · Arusha, Tanzania · WhatsApp {WHATSAPP_DISPLAY}
          </span>
          <span>Guide prices shown per person · Final quotes confirmed on enquiry</span>
        </div>
      </footer>

      <a
        className="whatsapp-fab"
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Prefer WhatsApp? Chat with our team"
      >
        <span className="whatsapp-fab-icon">
          <WhatsAppIcon width={24} height={24} />
        </span>
        <span className="whatsapp-fab-text">
          <strong>Chat on WhatsApp</strong>
          <small>
            <span className="whatsapp-status-dot" aria-hidden="true" />
            Our Arusha team replies fast
          </small>
        </span>
      </a>
    </>
  );
}
