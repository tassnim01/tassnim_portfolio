import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

const codeLines = [
  [75, 115, 80, '#EBC4C5'], [95, 140, 120, '#FFF5F0'], [95, 165, 70, '#D9B6A3'],
  [95, 190, 135, '#EBC4C5'], [115, 215, 80, '#FFF5F0'], [130, 285, 95, '#D9B6A3'],
  [150, 310, 60, '#FFF5F0'],
];

const open = {
  initial: { scaleX: 0.2, opacity: 0 },
  animate: { scaleX: 1, opacity: 1 },
  transition: { duration: 1, ease: 'easeOut' },
};

export default function HeroArt() {
  const scope = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateY = useSpring(x, { stiffness: 80, damping: 15 });
  const rotateX = useSpring(y, { stiffness: 80, damping: 15 });

  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to('svg', { y: -10, duration: 2, ease: 'sine.inOut', yoyo: true, repeat: 3 });
    });
  }, { scope });

  const move = (event) => {
    if (event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - rect.left) / rect.width - 0.5) * 16);
    y.set(((event.clientY - rect.top) / rect.height - 0.5) * -12);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="art" ref={scope} onPointerMove={move} onPointerLeave={reset}>
      <motion.div style={{ rotateX, rotateY }}>
        <svg
          viewBox="0 0 560 440"
          role="img"
          aria-label="Butterfly with one wing made of code and the other holding a mobile screen"
        >
          <motion.g {...open} style={{ originX: 1 }}>
            <path
              d="M270 215C225 60 60 30 45 120c-10 70 60 125 225 120-90 15-170 70-135 140 45 60 135-30 135-120Z"
              fill="#4A1022"
              stroke="#B7193B"
              strokeWidth="3"
            />
            {codeLines.map(([lx, ly, width, color], index) => (
              <motion.rect
                key={ly}
                x={lx}
                y={ly}
                width={width}
                height="10"
                rx="5"
                fill={color}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                style={{ originX: 0 }}
                transition={{ delay: 0.8 + index * 0.12 }}
              />
            ))}
          </motion.g>
          <motion.g {...open} style={{ originX: 0 }}>
            <path d="M290 215C335 60 500 30 515 120c10 70-60 125-225 120 90 15 170 70 135 140-45 60-135-30-135-120Z" fill="#B7193B" />
            <g transform="rotate(14 405 170)">
              <rect x="365" y="90" width="90" height="160" rx="16" fill="#FFF5F0" />
              <rect x="390" y="100" width="40" height="7" rx="3" fill="#270810" />
              <rect x="377" y="122" width="66" height="45" rx="8" fill="#EBC4C5" />
              <rect x="377" y="178" width="66" height="12" rx="6" fill="#D9B6A3" />
              <rect x="377" y="215" width="66" height="20" rx="10" fill="#B7193B" />
            </g>
          </motion.g>
          <rect x="273" y="150" width="14" height="190" rx="7" fill="currentColor" />
          <path d="M280 152q-10-60-50-75M280 152q10-60 50-75" fill="none" stroke="currentColor" strokeWidth="3" />
          <path d="M40 410C160 450 420 440 530 300" fill="none" stroke="#D9B6A3" strokeWidth="2" strokeDasharray="6 8" />
        </svg>
      </motion.div>
    </div>
  );
}
