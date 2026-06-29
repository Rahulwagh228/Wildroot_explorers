'use client';

import { useState, useEffect } from 'react';
import { SITE, waLink } from '../config';

const links = [
  { href: '#about', label: 'About' },
  { href: '#offerings', label: 'What We Do' },
  { href: '#why', label: 'Why Us' },
  { href: '#events', label: 'Events' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <nav className="nav">
      <a href="#" className="nav-brand" onClick={close}>
        <img src="/logo.png" alt="WildRoot Explorers logo" />
        <span>Wild<span className="accent">Root</span></span>
      </a>

      <ul className={`nav-links ${open ? 'open' : ''}`}>
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} onClick={close}>{l.label}</a>
          </li>
        ))}
        <li>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary nav-cta"
            onClick={close}
          >
            Chat on WhatsApp
          </a>
        </li>
      </ul>

      <button
        className={`nav-toggle ${open ? 'open' : ''}`}
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  );
}
