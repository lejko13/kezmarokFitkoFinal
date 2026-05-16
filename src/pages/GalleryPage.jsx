import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import DNavbar from '../components/dfitness/DNavbar';
import DFloatingAppButton from '../components/dfitness/DFloatingAppButton';
import DFooter from '../components/dfitness/DFooter';


const photos = [
  { src: "/fitkorecepce.jpg", alt: 'Recepcia fitness', span: 'col-span-2 row-span-2' },

  { src: "/stroj16.jpg", alt: 'Fitness zóna', span: '' },
  { src: "/stroj15.jpg", alt: 'Posilňovňa interiér', span: '' },


  { src: "/stroj14.jpg", alt: 'Hammer Strength stroj', span: '' },
  { src: "/stroj13.jpg", alt: 'Silové stroje', span: '' },
  { src: "/stroj12.jpg", alt: 'Leg press', span: '' },

  { src: "/stroj9.jpg", alt: 'Hammer Strength vybavenie', span: '' },
  { src: "/stroj8.jpg", alt: 'Fitness recepcia', span: '' },
  { src: "/stroj7.jpg", alt: 'Multifunkčný stroj', span: '' },

  { src: "/stroj6.jpg", alt: 'Tréningová zóna', span: '' },
  { src: "/storj5.jpg", alt: 'Silové vybavenie', span: '' },
  { src: "/stroj4.jpg", alt: 'Činky a lavičky', span: '' },

  { src: "/storj3.jpg", alt: 'Leg press stroje', span: '' },
  { src: "/stroj2.jpg", alt: 'Moderné fitness stroje', span: '' },
  { src: "/stroj1.jpg", alt: 'Kladkový systém', span: '' },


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