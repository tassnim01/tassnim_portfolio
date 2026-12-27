import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile.js';
import HeroArt from './HeroArt.jsx';
import './Hero.css';

const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <section className="hero" id="home">
      <motion.div
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.12 }}
      >
        {profile.availability && (
          <motion.p className="hero__status" variants={rise}>
            {profile.availability}
          </motion.p>
        )}
        <motion.p className="hero__hello" variants={rise}>Hi, I’m {profile.name}</motion.p>
        <motion.h1 variants={rise}>Web &amp; Mobile <em>Developer</em></motion.h1>
        <motion.p className="hero__text" variants={rise}>{profile.description}</motion.p>
        <motion.div className="hero__buttons" variants={rise}>
          <a className="btn btn--primary" href="#projects">
            View My Work <ArrowUpRight size={18} />
          </a>
          <a className="btn btn--ghost" href="#contact">Contact Me</a>
        </motion.div>
      </motion.div>

      <HeroArt />
    </section>
  );
}