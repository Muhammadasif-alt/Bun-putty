import Link from 'next/link';
import './preview.css';

export const metadata = {
  title: { default: 'Bun & Patty | Page 2', template: '%s | Bun & Patty' },
  robots: { index: false, follow: false },
};

export default function PreviewLayout({ children }) {
  return (
    <div className="bun-preview">
      <header className="preview-navbar">
        <div className="preview-header preview-wrap">
          <Link href="/page2" className="preview-brand">Bun <span>&amp;</span> Patty</Link>
          <nav aria-label="Page 2 navigation">
            <Link href="/page2#about">About</Link>
            <Link href="/page2/menu">Menu</Link>
            <Link href="/page2#reviews">Reviews</Link>
            <Link href="/page2#visit">Contact</Link>
          </nav>
          <Link href="/page2/menu" className="preview-button preview-header-cta">Explore Menu <span aria-hidden="true">↗</span></Link>
        </div>
      </header>
      {children}
      <footer className="preview-footer">
        <div className="preview-wrap">
          <Link href="/page2" className="preview-brand">Bun <span>&amp;</span> Patty</Link>
          <p>293 Dalhousie Street, Unit 101 · Ottawa</p>
          <a href="https://www.instagram.com/bunandpattycanada/">Instagram ↗</a>
        </div>
      </footer>
    </div>
  );
}
