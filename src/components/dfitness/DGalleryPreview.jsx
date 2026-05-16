import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const previewPhotos = [
  { src: 'https://media.base44.com/images/public/69f5d827c5ce0133f44af216/854d7120a_Snimkaobrazovky2026-05-14o214333.png', alt: 'Stroje Hammer Strength', span: 'col-span-2 row-span-2' },
  { src: 'https://media.base44.com/images/public/69f5d827c5ce0133f44af216/b2a7cc249_Snimkaobrazovky2026-05-14o214343.png', alt: 'Recepcia D-Fitness', span: '' },
  { src: 'https://media.base44.com/images/public/69f5d827c5ce0133f44af216/ba712fc82_Snimkaobrazovky2026-05-14o214403.png', alt: 'Činky a stroje', span: '' },
  { src: 'https://media.base44.com/images/public/69f5d827c5ce0133f44af216/2126efb08_Snimkaobrazovky2026-05-14o214507.png', alt: 'Hammer Strength Seated Bicep', span: '' },
  { src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80', alt: 'Moderné vybavenie', span: '' },
  { src: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80', alt: 'Voľné váhy', span: '' },
  { src: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80', alt: 'Funkčná zóna', span: '' },
  { src: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80', alt: 'Technogym stroje', span: '' },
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