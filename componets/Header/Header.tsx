import Link from "next/link";
import css from "./Header.module.css";
function Header() {
  return (
    <header className={css.header}>
      <nav>
        <ul className={css.navigation}>
          <li className={css.navigation_element}>
            <Link href="/"> Home</Link>
          </li>
          <li className={css.navigation_element}>
            <Link href="/about">About</Link>
          </li>
          <li className={css.navigation_element}>
            <Link href="/control-panel">Control Penel</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
