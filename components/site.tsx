'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/episodes', label: 'Episodes' },
  { href: '/imala-gootaa', label: 'Imala Gootaa' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Site({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || '/';

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="header-inner">
          <Link href="/" className="brand-wordmark" aria-label="Margaa Show Home">
            <span className="brand-margaa">MARGAA</span>
            <span className="brand-show">Show</span>
          </Link>

          <nav aria-label="Primary Navigation" className="desktop-nav">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link${isActive(item.href) ? ' nav-link-active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <a
            href="https://www.youtube.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="header-cta-desktop"
          >
            <span className="material-symbols-outlined ms-fill" style={{ fontSize: 18 }} aria-hidden="true">
              play_circle
            </span>
            <span>YouTube Subscribe</span>
          </a>

          <div className="mobile-actions">
            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="header-cta-mobile"
            >
              <span className="material-symbols-outlined ms-fill" style={{ fontSize: 16 }} aria-hidden="true">
                play_circle
              </span>
              <span>YouTube</span>
            </a>

            <button
              type="button"
              id="mobile-menu-toggle"
              aria-label="Open navigation menu"
              aria-expanded={open}
              onClick={() => setOpen((prev) => !prev)}
              className="mobile-menu-btn"
            >
              <span className="material-symbols-outlined" style={{ fontSize: 20 }} aria-hidden="true">
                {open ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        <nav aria-label="Mobile Navigation" className={`mobile-nav-panel${open ? ' open' : ''}`}>
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`mobile-nav-link${isActive(item.href) ? ' mobile-nav-link-active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <main className="site-main">{children}</main>

      <footer id="footer" className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand-col">
              <Link href="/" className="brand-wordmark">
                <span className="brand-margaa">MARGAA</span>
                <span className="brand-show">Show</span>
              </Link>
              <p className="body-md">
                Sagantaa marii, seenaa fi gaaffii fi deebii Afaan Oromoo kan Margaa Angaasuutiin qophaa&apos;u.
              </p>
            </div>

            <div className="footer-nav-col">
              <span className="label-sm" style={{ marginBottom: 4 }}>Navigation</span>
              <Link href="/" className="footer-link">Home</Link>
              <Link href="/episodes" className="footer-link">Episodes</Link>
              <Link href="/imala-gootaa" className="footer-link">Imala Gootaa</Link>
              <Link href="/about" className="footer-link">About</Link>
            </div>

            <div className="footer-channels-col">
              <span className="label-sm" style={{ marginBottom: 4 }}>Channels &amp; Contact</span>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                YouTube — Margaa Show
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                Facebook — Margaa Show
              </a>
              <Link href="/contact" className="footer-link">Finfinnee / Addis Ababa</Link>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="mono-sm" style={{ margin: 0, color: 'var(--muted)' }}>
              © 2026 Margaa Show. Mirgi Qopheessaa Seeraan Eegamaadha.
            </p>
            <span className="mono-sm" style={{ color: 'var(--primary)' }}>IMALA GOOTAA</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
