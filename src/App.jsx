
import { MotionConfig } from 'motion/react';
import { links } from './data/profile.js';
import Navbar from './components/Navbar.jsx';
import Hero from './sections/Hero.jsx';
import useLenis from './hooks/useLenis.js';
import useTheme from './hooks/useTheme.js';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  useLenis();

  return (
    <MotionConfig reducedMotion="user">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        {links.map((label) => (
          <section key={label} id={label.toLowerCase()} className="placeholder">
            <h2>{label}</h2>
            <p>Coming soon.</p>
          </section>
        ))}
      </main>
    </MotionConfig>
  );
}
