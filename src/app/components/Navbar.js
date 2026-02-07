import styles from "./Navbar.module.css";
import Link from "next/link";
export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <ul className ={styles.navLinks}>
          <img src="/images/logo-dark.png" alt="Company Logo" className={styles.logo} />
          <li> 
        <Link href="/home">Home</Link>
        </li>
        <li>
        <Link href="/about">About </Link>
        </li>
        <li>News</li>
        <li>Element</li>
        <li>Contact</li>
      </ul>
     
    </nav>
  );
}