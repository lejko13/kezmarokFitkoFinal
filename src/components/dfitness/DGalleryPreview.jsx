import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const previewPhotos = [
    {src: "/fitkorecepce.jpg", alt: 'Recepcia fitness', span: 'col-span-2 row-span-2' },
  { src: "/stroj16.jpg", alt: 'Fitness zóna', span: '' },
  { src: "/stroj15.jpg", alt: 'Posilňovňa interiér', span: '' },

  { src: "/stroj14.jpg", alt: 'Hammer Strength stroj', span: '' },
  { src: "/stroj13.jpg", alt: 'Silové stroje', span: '' },
  { src: "/stroj12.jpg", alt: 'Leg press', span: '' },



];

export default function DGalleryPreview() {
  return (
    <section id="gallery" className="py-24 md:py-32 bg-secondary relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[400px] h-[300px] bg-primary/8 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-primary text-sm font-bold uppercase tracking-widest mb-3"
            >
              Naše priestory
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-barlow text-5xl md:text-6xl font-black text-white uppercase tracking-tight"
            >
              Galéria
            </motion.h2>
          </div>
          <Link
            to="/galeria"
            className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white font-bold text-sm uppercase tracking-wider rounded hover:bg-white/5 hover:border-white/40 transition-all flex-shrink-0"
          >
            Zobraziť všetko <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-4 gap-3" style={{ gridAutoRows: '180px' }}>
          {previewPhotos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              className={`relative group overflow-hidden rounded-xl border border-border hover:border-primary/50 transition-all duration-300 ${photo.span}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 rounded-xl" />
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/galeria"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-bold text-sm uppercase tracking-wider rounded hover:bg-primary/80 transition-all hover:shadow-[0_0_30px_rgba(180,30,20,0.5)]"
          >
            Celá galéria <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}