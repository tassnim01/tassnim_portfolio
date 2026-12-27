import { useEffect } from 'react';
import Lenis from 'lenis';

export default function useLenis() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      anchors: { offset: -80 },
      autoRaf: true,
    });

    return () => lenis.destroy();
  }, []);
}
