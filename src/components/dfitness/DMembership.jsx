import React from 'react';
import { motion } from 'framer-motion';
import { Check, Zap } from 'lucide-react';

const plans = [
  {
    name: 'Jednorázový vstup',
    price: '5',
    unit: '/ vstup',
    desc: 'Skúste D-Fitness bez záväzkov.',
    features: ['1 tréning (60 min)', 'Prístup ku všetkým zariadeniam', 'Mobilný vstup', 'Šatňa k dispozícii'],
    cta: 'Kúpiť vstup',
    highlight: false,
  },
  {
    name: 'Mesačná permanentka',
    price: '29',
    unit: '/ mesiac',
    desc: 'Neobmedzený prístup. Cvičte kedykoľvek chcete.',
    features: ['Neobmedzené vstupy (6:00–21:00)', 'Prístup ku všetkým zariadeniam', 'Mobilný vstup', 'Šatňa k dispozícii', 'MultiSport kompatibilné', 'Prístup na Fitness Bootcamp'],
    cta: 'Aktivovať mesačnú',
    highlight: true,
  },
  {
    name: 'Ročná permanentka',
    price: '249',
    unit: '/ rok',
    desc: 'Najlepšia hodnota pre serióznych cvičencov.',
    features: ['Neobmedzené vstupy (6:00–21:00)', 'Prístup ku všetkým zariadeniam', 'Mobilný vstup', 'Šatňa k dispozícii', 'MultiSport kompatibilné', 'Prístup na Fitness Bootcamp', 'Prioritná podpora'],
    cta: 'Aktivovať ročnú',
    highlight: false,
  },
];

export default function DMembership() {
  return (
    <section id="membership" className="py-24 md:py-32 bg-black relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-primary text-sm font-bold uppercase tracking-widest mb-3"
          >
            Členstvá a vstupy
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-barlow text-5xl md:text-6xl font-black text-white uppercase tracking-tight"
          >
            Vyberte si plán
          </motion.h2>
          <p className="mt-4 text-muted-foreground text-sm">Žiadne skryté poplatky. Vstupy zakúpite cez aplikáciu D-Fitness Kežmarok.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-xl border p-8 flex flex-col ${
                plan.highlight
                  ? 'bg-card border-primary shadow-[0_0_40px_rgba(180,30,20,0.25)]'
                  : 'bg-card border-border'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1 bg-primary rounded-full text-white text-xs font-bold uppercase tracking-wider">
                    <Zap className="w-3 h-3" /> Najpopulárnejší
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-sm font-bold text-white/50 uppercase tracking-widest mb-3">{plan.name}</h3>
                <div className="flex items-end gap-1">
                  <span className="font-barlow text-6xl font-black text-white leading-none">€{plan.price}</span>
                  <span className="text-muted-foreground text-sm mb-2">{plan.unit}</span>
                </div>
                <p className="mt-3 text-muted-foreground text-sm">{plan.desc}</p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map(f => (
                  <li key={f} className="flex items-center gap-3 text-sm text-white/70">
                    <div className="w-4 h-4 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-2.5 h-2.5 text-primary" />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block text-center py-3.5 rounded font-bold text-sm uppercase tracking-wider transition-all ${
                  plan.highlight
                    ? 'bg-primary text-white hover:bg-primary/80 hover:shadow-[0_0_20px_rgba(180,30,20,0.5)]'
                    : 'border border-white/20 text-white hover:bg-white/5 hover:border-white/40'
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}