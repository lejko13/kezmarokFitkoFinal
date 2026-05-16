import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

export default function DVideoReel() {
  return (
    <section className="py-24 md:py-32 bg-black relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/12 blur-[140px] rounded-full" />
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/8 blur-[100px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-primary text-sm font-bold uppercase tracking-widest mb-4">
              Motivácia v akcii
            </p>
            <h2 className="font-barlow text-5xl md:text-6xl font-black text-white uppercase tracking-tight leading-none mb-6">
              Zažite D-Fitness<br />
              <span className="text-primary drop-shadow-[0_0_20px_rgba(200,40,20,0.6)]">na vlastnej koži</span>
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-8 max-w-md">
              Pozrite si naše priestory v akcii. Profesionálne vybavenie, motivujúca atmosféra 
              a komunita ľudí, ktorí idú za svojimi cieľmi každý deň.
            </p>

            <div className="flex flex-wrap gap-6">
              {[
                { num: '1800+', label: 'Sledovateľov' },
                { num: '5.0', label: 'Hodnotenie' },
                { num: '365', label: 'Dní v roku' },
              ].map(stat => (
                <div key={stat.label}>
                  <p className="font-barlow text-4xl font-black text-primary drop-shadow-[0_0_15px_rgba(200,40,20,0.5)]">{stat.num}</p>
                  <p className="text-white/40 text-xs uppercase tracking-widest">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-3">
              <a
                href="https://www.instagram.com/dfitness_kezmarok/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 border border-white/20 bg-white/5 backdrop-blur-sm text-white font-bold text-xs uppercase tracking-wider rounded-lg hover:bg-white/10 hover:border-white/40 transition-all"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                Instagram
              </a>
              <a
                href="https://www.facebook.com/fyziotrener/?locale=sk_SK"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 border border-white/20 bg-white/5 backdrop-blur-sm text-white font-bold text-xs uppercase tracking-wider rounded-lg hover:bg-white/10 hover:border-white/40 transition-all"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                Facebook
              </a>
            </div>
          </motion.div>

          {/* Video Reel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/40 via-primary/10 to-transparent rounded-3xl blur-xl" />
              <div className="absolute -inset-1 bg-gradient-to-br from-primary/30 to-transparent rounded-2xl" />
              
              <div className="relative rounded-2xl overflow-hidden border border-primary/30 shadow-[0_0_60px_rgba(180,30,20,0.35)]">
                <iframe
                  src="https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F8452030901525985%2F&show_text=false&width=267&t=0"
                  width="267"
                  height="476"
                  style={{ border: 'none', overflow: 'hidden', display: 'block' }}
                  scrolling="no"
                  frameBorder="0"
                  allowFullScreen
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  title="D-Fitness Reel"
                />
              </div>

              {/* Play badge */}
              <div className="absolute -bottom-4 -right-4 w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-[0_0_25px_rgba(180,30,20,0.7)] border-2 border-black">
                <Play className="w-5 h-5 text-white fill-white ml-0.5" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}