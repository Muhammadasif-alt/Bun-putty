import Link from 'next/link';
import { directionsUrl } from './LocationMap';

export default function SiteFooter({ light = false, home = light ? '/page2' : '/' }) {
  const pages = [
    ['Home', home],
    ['Full Menu', home === '/' ? '/menu' : `${home}/menu`],
    ...(home === '/page2' ? [['Deals', '/page2#deals']] : []),
    ['About Us', `${home}#about`],
    ['Reviews', `${home}#reviews`],
    ['Visit Us', `${home}#visit`],
  ];

  return (
    <footer className={`site-footer${light ? ' site-footer-light' : ''}`}>
      <div className="site-footer-inner">
        <div className="site-footer-grid">
          <div>
            <Link href={home} className="site-footer-brand">Bun <span>&amp;</span> Patty</Link>
            <p className="site-footer-description">Smash burgers, crispy chicken burgers and house-cut fries, made to order in Ottawa’s ByWard Market.</p>
          </div>
          <nav aria-label="Footer pages">
            <h2>Pages</h2>
            <ul>
              {pages.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}
            </ul>
          </nav>
          <div>
            <h2>Contact</h2>
            <address>
              <a href={directionsUrl}>293 Dalhousie St, Unit 101<br />Ottawa, ON K1N 7E5</a>
              <a href="tel:+16137893131">+1 613-789-3131</a>
              <a href="https://www.instagram.com/bunandpattycanada/">Instagram · @bunandpattycanada</a>
            </address>
          </div>
        </div>
        <p className="site-footer-copyright">© 2026 Bun &amp; Patty</p>
      </div>
    </footer>
  );
}
