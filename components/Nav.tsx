'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from "react";



export default function Nav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (path: string) => {
    if (!pathname) return false;
    if (path === '/' && pathname === '/') return true;
    if (path !== '/' && pathname.startsWith(path)) return true;
    return false;
  };



  return (
    <nav>
      <Link href="/" className="nav-logo">
        <img
          src="/images/novum-mark.svg"
          alt="Novum"
          className="logo-mark"
        />
      </Link>
      {/* <ul className="nav-links">
        <li><Link href="/" className={isActive('/') ? 'active' : ''}>Home</Link></li>
        <li><Link href="/about" className={isActive('/about') ? 'active' : ''}>About</Link></li>
        <li><Link href="/projects" className={isActive('/projects') ? 'active' : ''}>Projects</Link></li>
        <li><Link href="/contact" className={isActive('/contact') ? 'active' : ''}>Connect</Link></li>
        <li>  </li>
      </ul> */}
      <button
        className={`hamburger ${menuOpen ? "open" : ""}`}
        aria-label="Open menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
      <li>
        <Link href="/" className={isActive("/") ? "active" : ""}>
          Home
        </Link>
      </li>
      <li>
        <Link href="/about" className={isActive("/about") ? "active" : ""}>
          About
        </Link>
      </li>
      <li>
        <Link href="/projects" className={isActive("/projects") ? "active" : ""}>
          Projects
        </Link>
      </li>
      <li>
        <Link href="/contact" className={isActive("/contact") ? "active" : ""}>
          Connect
        </Link>
      </li>
    </ul>
    </nav>
  );
}
