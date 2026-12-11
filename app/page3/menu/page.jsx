import Link from 'next/link';
import FullMenu from '../FullMenu';
import styles from '../menu.module.css';

export const metadata = { title: 'Full Menu | Bun & Patty', robots: { index: false, follow: false } };

export default function Page3Menu() {
  return (
    <main className={styles.menuPage}>
      <Link className={styles.dealLink} href="/page3#menu">Back to Bun &amp; Patty</Link>
      <FullMenu />
    </main>
  );
}
