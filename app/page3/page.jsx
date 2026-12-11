import Image from 'next/image';
import Link from 'next/link';
import Menu from '../Menu';
import Reviews from '../Reviews';
import SiteFooter from '../SiteFooter';
import VisitUs from '../VisitUs';
import HeroVideo from './HeroVideo';
import styles from './page.module.css';

export const metadata = {
  title: 'Bun & Patty | Smash Burgers in Ottawa',
  robots: { index: false, follow: false },
};

export default function Page3() {
  return (
    <>
      <main className={`homepage ${styles.main}`}>
        <div className={styles.hero}>
          <HeroVideo />
          <header className={styles.header}>
            <Link href="/page3" className={styles.brand}>
              Bun <span>&amp;</span> Patty
            </Link>
            <nav className={styles.nav} aria-label="Main navigation">
              <Link href="#menu">Menu</Link>
              <Link href="#about">About Us</Link>
              <Link href="#reviews">Reviews</Link>
              <Link href="#visit">Visit Us</Link>
            </nav>
            <a className={styles.order} href="https://www.ubereats.com/">Order Online</a>
          </header>
          <div className={styles.content}>
            <h1><span>The Ultimate</span><span>Burger Haven</span></h1>
            <Link className={styles.cta} href="#menu">View Menu</Link>
          </div>
        </div>
        <div className={styles.feature}>
          <section className={styles.featureLayout} aria-labelledby="page3-feature-title">
            <div className={styles.featurePhoto}>
              <Image
                src="/images/bg-image-3.png"
                alt="Bun & Patty smash burgers"
                fill
                sizes="(max-width: 760px) 100vw, 51vw"
              />
            </div>
            <div className={styles.featureCopy}>
              <h2 id="page3-feature-title">Bring your crew to <span>Bun &amp; Patty</span></h2>
              <p>Meet up over smash burgers in Ottawa’s ByWard Market.</p>
              <p>Come by for fresh-ground AAA beef smashed to order, crispy chicken burgers, and house-cut fries. Grab lunch with coworkers or stop in with friends while you’re in the Market.</p>
              <p>Find us at 293 Dalhousie Street.</p>
              <Link href="#visit" className={styles.featureLink}>Plan your visit</Link>
            </div>
          </section>
        </div>
        <Menu fullMenuHref="/page3/menu" categoryHrefPrefix="/page3/menu#menu-" />
        <div id="about" className={styles.feature}>
          <section className={`${styles.featureLayout} ${styles.aboutLayout}`} aria-labelledby="page3-about-title">
            <div className={styles.featureCopy}>
              <h2 id="page3-about-title">About <span>Bun &amp; Patty</span></h2>
              <p>Smash burgers, crispy chicken burgers, and house-cut fries.</p>
            </div>
            <div className={`${styles.featurePhoto} ${styles.storefront}`}>
              <Image
                src="/images/ChatGPT Image Dec 10, 2026, 04_47_58 PM.png"
                alt="Bun & Patty storefront on Dalhousie Street"
                fill
                sizes="(max-width: 760px) 100vw, 51vw"
              />
            </div>
          </section>
        </div>
        <Reviews gridClassName={styles.reviewGrid} />
        <VisitUs />
      </main>
      <SiteFooter light home="/page3" />
    </>
  );
}
