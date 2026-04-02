import Link from 'next/link';
import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="container header-content">
        <Link href="/" className="logo">
          Levi Fashions
        </Link>
        <nav className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/products">Shop</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="auth-links">
          <Link href="/login" className="login-link">Sign In</Link>
          <Link href="/cart" className="cart-link">Cart (0)</Link>
        </div>
      </div>
    </header>
  );
}
