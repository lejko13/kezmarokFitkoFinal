import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import DNavbar from '../components/dfitness/DNavbar';
import DFloatingAppButton from '../components/dfitness/DFloatingAppButton';
import DFooter from '../components/dfitness/DFooter';

const photos = [
  {
    src: 'https://media.base44.com/images/public/69f5d827c5ce0133f44af216/854d7120a_Snimkaobrazovky2026-05-14o214333.png',
    alt: 'D-Fitness posilňovňa – stroje a lavičky',
    caption: 'Profesionálne stroje Hammer Strength',
  },
  {
    src: 'https://media.base44.com/images/public/69f5d827c5ce0133f44af216/b2a7cc249_Snimkaobrazovky2026-05-14o214343.png',
    alt: 'D-Fitness recepcia',
    caption: 'Recepcia D-Fitness',
  },
  {
    src: 'https://media.base44.com/images/public/69f5d827c5ce0133f44af216/ba712fc82_Snimkaobrazovky2026-05-14o214403.png',
    alt: 'D-Fitness činky a stroje',
    caption: 'Kompletná sada profesionálnych činiek',
  },
  {
    src: 'https://media.base44.com/images/public/69f5d827c5ce0133f44af216/2126efb08_Snimkaobrazovky2026-05-14o214507.png',
    alt: 'Hammer Strength Seated Bicep stroj',
    caption: 'Hammer Strength – Seated Bicep',
  },
  {
    src: 'https://media.base44.com/images/public/69f5d827c5ce0133f44af216/c9249d1ff_fokta.jpg',
    alt: 'D-Fitness kardio zóna',
    caption: 'Kardio zóna – Life Fitness bežecké pásy',
  },
  {
    src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80',
    alt: 'Posilňovňa vybavenie',
    caption: 'Moderné tréningové vybavenie',
  },
  {
    src: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1200&q=80',
    alt: 'Činky',
    caption: 'Voľné váhy a činky',
  },
  {
    src: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&q=80',
    alt: 'Tréning',
    caption: 'Funkčná tréningová zóna',
  },
  {
    src: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1200&q=80',
    alt: 'Stroje v posilňovni',
    caption: 'Technogym – profesionálne stroje',
  },
  {
    src: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=1200&q=80',
    alt: 'Bench press',
    caption: 'Zóna bench pressu',
  },
  {
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80',
    alt: 'Posilňovňa interiér',
    caption: 'Priestranný interiér posilňovne',
  },
  {
    src: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=1200&q=80',
    alt: 'Kettlebelly a funkčné náradie',
    caption: 'Funkčná zóna – kettlebells a náradie',
  },
];

export default function GalleryPage() {
  const [lightbox, setLightbox] = useState(null);

  const prev = () => setLightbox((lightbox - 1 + photos.length) % photos.length);
  const next = () => setLightbox((lightbox + 1) % photos.length);

  return (
    <div className="min-h-screen bg-black">
      <DNavbar />

      {/* Hero */}
      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-primary text-sm font-bold uppercase tracking-widest mb-3"
        >
          Naša posilňovňa
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-barlow text-5xl md:text-7xl font-black text-white uppercase tracking-tight"
        >
          Galéria
        </motion.h1>
        <p className="mt-4 text-muted-foreground max-w-xl">
          Pozrite si reálne priestory D-Fitness. Profesionálne vybavenie, čisté prostredie a moderné stroje pripravené na váš tréning.
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              onClick={() => setLightbox(i)}
              className={`relative group cursor-pointer overflow-hidden rounded-xl border border-border hover:border-primary/50 transition-all duration-300 ${
                i === 0 || i === 4 ? 'col-span-2 row-span-2' : ''
              }`}
              style={{ aspectRatio: i === 0 || i === 4 ? '16/9' : '4/3' }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-xs font-medium bg-black/60 backdrop-blur-sm rounded px-2 py-1 inline-block">
                  {photo.caption}
                </p>
              </div>
              {/* Red glow on hover */}
              <div className="absolute inset-0 shadow-[inset_0_0_30px_rgba(180,30,20,0)] group-hover:shadow-[inset_0_0_30px_rgba(180,30,20,0.2)] transition-all duration-300 rounded-xl pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <motion.div
              key={lightbox}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={photos[lightbox].src}
                alt={photos[lightbox].alt}
                className="w-full max-h-[80vh] object-contain rounded-xl"
              />
              <p className="text-center text-white/50 text-sm mt-3">{photos[lightbox].caption}</p>
              <p className="text-center text-white/20 text-xs mt-1">{lightbox + 1} / {photos.length}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <DFooter />
      <DFloatingAppButton />
    </div>
  );
}