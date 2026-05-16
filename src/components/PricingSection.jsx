import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const plans = [
  {
    entries: '3',
    label: 'VSTUPY',
    price: '22,05 €',
    desc: 'Praktický balík na vyskúšanie súkromného tréningu alebo občasné cvičenie.',
    features: ['7,35 € za jeden vstup', '3 samostatné rezervácie po 75 minút', 'Vhodné pre samostatný tréning aj tréning vo dvojici'],
    highlighted: false,
  },
  {
    entries: '5',
    label: 'VSTUPOV',
    price: '35 €',
    desc: 'Výhodná voľba pre pravidelný tréning bez mesačnej viazanosti.',
    features: ['7,00 € za jeden vstup', '5 rezervácií po 75 minút', 'Flexibilné využitie podľa vášho rozvrhu'],
    highlighted: false,
  },
  {
    entries: '10',
    label: 'VSTUPOV',
    price: '60 €',
    desc: 'Najlepšia cena pre tých, ktorí chcú trénovať pravidelne a mať svoj priestor istý.',
    features: ['6,00 € za jeden vstup', 'Štandardná cena 65 €, akciová cena 60 €', 'Akcia platí do 30. 4. 2026'],
    highlighted: true,
  },
];

export default function PricingSection() {
  return (
    <section id="cennik" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-14">
          <h2 className="text-4xl md:text-5xl font-black text-secondary uppercase tracking-tight">
            Cenník
          </h2>
          <p className="text-muted-foreground max-w-md text-base leading-relaxed">
            Vyberte si jednorazový vstup alebo výhodný balík. Každý rezervovaný časový slot trvá 75 minút a vstup riešite priamo cez aplikáciu Gymify.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`rounded-xl p-8 border-2 transition-all ${
                plan.highlighted
                  ? 'bg-secondary border-primary text-white shadow-xl shadow-primary/10'
                  : 'bg-white border-border hover:border-primary/30'
              }`}
            >
              <div className="flex items-baseline gap-1">
                <span className={`text-5xl font-black ${plan.highlighted ? 'text-primary' : 'text-primary'}`}>
                  {plan.entries}
                </span>
              </div>
              <p className={`text-sm font-bold uppercase tracking-wider mt-1 ${plan.highlighted ? 'text-white/80' : 'text-muted-foreground'}`}>
                {plan.label}
              </p>
              <p className={`text-3xl font-black mt-4 ${plan.highlighted ? 'text-primary' : 'text-secondary'}`}>
                {plan.price}
              </p>
              <p className={`mt-4 text-sm leading-relaxed ${plan.highlighted ? 'text-white/70' : 'text-muted-foreground'}`}>
                {plan.desc}
              </p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f, j) => (
                  <li key={j} className={`flex items-start gap-2 text-sm ${plan.highlighted ? 'text-white/80' : 'text-muted-foreground'}`}>
                    <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.highlighted ? 'text-primary' : 'text-primary'}`} />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#kontakt"
                className={`mt-8 block text-center py-3 rounded-md font-bold text-sm uppercase tracking-wider transition-colors ${
                  plan.highlighted
                    ? 'bg-primary text-secondary hover:bg-primary/90'
                    : 'bg-secondary text-white hover:bg-secondary/90'
                }`}
              >
                Kúpiť balík
              </a>
            </motion.div>
          ))}
        </div>

        {/* Single entry */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 bg-secondary rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-white font-medium">Jednorazový vstup bez balíka</p>
          <p className="text-primary text-2xl font-black">7,50 €</p>
          <a href="#kontakt" className="px-8 py-3 bg-primary text-secondary font-bold text-sm uppercase tracking-wider rounded-md hover:bg-primary/90 transition-colors">
            Rezervovať vstup
          </a>
        </motion.div>

        <p className="mt-4 text-center text-muted-foreground text-sm">
          Platba prebieha bezpečne online platobnou kartou cez Gymify.
        </p>
      </div>
    </section>
  );
}