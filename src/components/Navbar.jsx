import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { links } from '../data/profile.js';
import './Navbar.css';

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav ${scrolled || open ? 'nav--solid' : ''}`}>
      <a className="nav__logo" href="#home" onClick={close}>TK<span>.</span></a>

      <nav id="menu" aria-label="Main" className={`nav__links ${open ? 'is-open' : ''}`}>
        {links.map((label, index) => (
          <a key={label} href={`#${label.toLowerCase()}`} onClick={close}>
            <span aria-hidden="true">0{index + 1}</span>{label}
          </a>
        ))}
        <a className="nav__menu-talk" href="#contact" onClick={close}>Let’s Talk</a>
      </nav>

      <div className="nav__actions">
        <button
          className="nav__icon"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Activate light mode' : 'Activate dark mode'}
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <a className="btn btn--primary nav__talk" href="#contact">Let’s Talk</a>
        <button
          className="nav__icon nav__burger"
          onClick={() => setOpen((current) => !current)}
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}