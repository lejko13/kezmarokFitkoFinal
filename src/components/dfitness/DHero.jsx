import React from 'react';
import { motion } from 'framer-motion';
import { Star, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import DAppButtons from './DAppButtons';

const GYM_IMG = 'https://media.base44.com/images/public/69f5d827c5ce0133f44af216/c9249d1ff_fokta.jpg';

export default function DHero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-black">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={GYM_IMG} alt="D-Fitness posilňovňa" className="w-full h-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60" />
        {/* Neon glow */}
        <div className="absolute bottom-0 left-0 w-[700px] h-[350px] bg-primary/25 blur-[130px] rounded-full" />
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-primary/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16">
        <div className="max-w-7xl ">
          {/* Social proof badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/50 bg-primary/10 backdrop-blur-sm mb-8 shadow-[0_0_20px_rgba(180,30,20,0.15)]"
          >
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-primary text-primary" />
              ))}
            </div>
            <span className="text-white/80 text-xs font-medium">Hodnotenie 5.0</span>
            <span className="text-white/30">•</span>
            <Users className="w-3.5 h-3.5 text-white/60" />
            <span className="text-white/80 text-xs font-medium">1 800+ sledovateľov</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-barlow text-6xl sm:text-7xl md:text-8xl  lg:text-9xl font-black text-white leading-[0.88] tracking-tight uppercase"
          >
            VAŠE CIELE.
            <span className="text-primary drop-shadow-[0_0_30px_rgba(200,40,20,0.8)]">VÁŠ ČAS.</span><br />
            365 DNÍ.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 text-white/60 text-lg md:text-xl leading-relaxed"
          >
            D-Fitness je spojenie fyzioterapie a kondičného cvičenia. Autonómna posilňovňa 
            s profesionálnymi strojmi Hammer Strength a Technogym — vstup cez mobil, bez recepcie.
          </motion.p>

          {/* Tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-6 flex flex-wrap gap-3"
          >
            {['Otvorené 6:00 – 21:00', 'MultiSport akceptovaný'].map(tag => (
              <span key={tag} className="px-3 py-1.5 bg-white/5 border border-white/10 backdrop-blur-sm rounded text-xs text-white/50 font-medium tracking-wide uppercase">
                {tag}
              </span>
            ))}
            <span className="px-3 py-1.5 bg-primary/20 border border-primary/40 backdrop-blur-sm rounded text-xs text-primary font-medium tracking-wide uppercase shadow-[0_0_12px_rgba(180,30,20,0.3)]">
              Mobilný vstup
            </span>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-10 flex gap-4"
          >
            <Link
              to="/clenstvo"
              className="inline-block mb-6 px-8 py-4 bg-primary text-white font-bold text-sm uppercase tracking-wider rounded-lg hover:bg-primary/80 transition-all hover:shadow-[0_0_35px_rgba(180,30,20,0.7)] active:scale-95"
            >
              Získať prístup
            </Link>
            
          </motion.div>

          {/* App download buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.7 }}
          >
            <p className="text-white/30 text-xs uppercase tracking-widest mb-3">Stiahnuť aplikáciu</p>
            <DAppButtons variant="ghost" size="md" />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/20 text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent" />
      </motion.div>
    </section>
  );
}