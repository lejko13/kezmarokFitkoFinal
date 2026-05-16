import React from 'react';
import { motion } from 'framer-motion';

const LOC1_IMG = 'https://media.base44.com/images/public/69f5d827c5ce0133f44af216/dbd0d5404_generated_7aebc29b.png';
const LOC2_IMG = 'https://media.base44.com/images/public/69f5d827c5ce0133f44af216/2dcc56ff7_generated_735ce70b.png';

const locations = [
  {
    name: 'MARTINA BENKU',
    address: 'Martina Benku 7887/1A, 080 01 Prešov. Hlavná prevádzka s priamou rezerváciou cez Gymify.',
    img: LOC1_IMG,
  },
  {
    name: 'ŠVÁBY',
    address: 'Švábska 41/A, 080 05 Prešov. Druhá prevádzka pre tréning v súkromnom režime.',
    img: LOC2_IMG,
  },
];

export default function LocationsSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-6">
          {locations.map((loc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative rounded-xl overflow-hidden h-64 md:h-72 group"
            >
              <img src={loc.img} alt={loc.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end p-8">
                <h3 className="text-3xl md:text-4xl font-black text-white uppercase italic tracking-tight">
                  {loc.name}
                </h3>
                <p className="mt-2 text-white/70 text-sm max-w-sm">{loc.address}</p>
                <a href="#cennik" className="mt-5 inline-block px-8 py-3 bg-primary text-secondary font-bold text-sm uppercase tracking-wider rounded-md hover:bg-primary/90 transition-colors w-fit">
                  Rezervovať termín
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}