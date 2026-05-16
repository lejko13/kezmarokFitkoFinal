import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Marek H.',
    role: 'Člen od 2023',
    text: 'Najlepšia posilňovňa v okolí Kežmarku. Vybavenie Hammer Strength je svetová trieda a možnosť prísť kedykoľvek je neoceniteľná. Odporúčam každému!',
    stars: 5,
  },
  {
    name: 'Jana K.',
    role: 'MultiSport členka',
    text: 'Konečne posilňovňa, kde môžem cvičiť aj po práci bez toho, aby bola zatvorená. Autonómny prístup cez telefón je super vec. Prostredie je čisté a moderné.',
    stars: 5,
  },
  {
    name: 'Tomáš B.',
    role: 'Fitness Bootcamp',
    text: 'D-Fitness Bootcamp program zmenil môj prístup k tréningu. Kombinácia kondičného a silového tréningu prináša výsledky, ktoré som nečakal tak rýchlo.',
    stars: 5,
  },
  {
    name: 'Lucia M.',
    role: 'Mesačná permanentka',
    text: 'Páči sa mi, že stroje Technogym sú vždy v perfektnom stave. Personalizovaný prístup a pokojná atmosféra bez zbytočného ruchu — presne to, čo som hľadala.',
    stars: 5,
  },
];

export default function DTestimonials() {
  return (
    <section className="py-24 bg-secondary relative overflow-hidden ">
      <div className="absolute top-0 right-0 w-[400px] h-[300px] bg-primary/8 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" >
        <div className="text-center mb-14">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-primary text-sm font-bold uppercase tracking-widest mb-3">
            Referencie
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-barlow text-4xl md:text-5xl font-black text-white uppercase tracking-tight"
          >
            Čo hovoria naši členovia
          </motion.h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5  ">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-black/60 backdrop-blur-sm border border-border rounded-2xl p-6 flex flex-col gap-4 hover:border-primary/30 hover:shadow-[0_0_30px_rgba(180,30,20,0.12)] transition-all duration-300"
            >
              <div className="flex gap-0.5">
                {[...Array(t.stars)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-white/75 text-sm leading-relaxed italic flex-1">
                "{t.text}"
              </p>
              <div className="pt-2 border-t border-white/8">
                <p className="text-white font-bold text-sm">{t.name}</p>
                <p className="text-muted-foreground text-xs">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}