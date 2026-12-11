import { Link } from "waku";
import ThemeToggle from "@/components/ThemeToggle";

export default function Header() {
  return (
    <header className="site-header">
      <div className="site-header-theme">
        <ThemeToggle />
      </div>
      <nav className="site-nav site-nav--stacked" aria-label="Main">
        <Link to="/">portfolio.</Link>
        <Link to="/about">about.</Link>
      </nav>
    </header>
  );
}
