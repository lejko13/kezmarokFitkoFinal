import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'REGISTRÁCIA',
    desc: 'V aplikácii Gymify si vytvoríte účet a zvolíte si Cvič Sám ako svoju posilňovňu.',
  },
  {
    num: '02',
    title: 'KREDIT',
    desc: 'Dobijete si kredit platobnou kartou alebo si vyberiete vstupový balík.',
  },
  {
    num: '03',
    title: 'REZERVÁCIA',
    desc: 'Vyberiete si voľný čas. Jeden tréningový slot trvá 75 minút.',
  },
  {
    num: '04',
    title: 'TRÉNING',
    desc: 'V čase rezervácie otvoríte fitko QR kódom a cvičíte v úplnom súkromí.',
  },
];

export default function HowItWorks() {
  return (
    <section id="ako-to-funguje" className="py-20 md:py-28 bg-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-14">
          <h2 className="text-4xl md:text-5xl font-black text-secondary uppercase tracking-tight">
            Ako to funguje
          </h2>
          <p className="text-muted-foreground max-w-md text-base leading-relaxed">
            Proces je jednoduchý a samoobslužný. Všetko vybavíte v aplikácii Gymify, od registrácie až po otvorenie dverí.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="text-4xl font-black text-primary">{step.num}</span>
              <h3 className="mt-4 text-lg font-bold text-secondary uppercase tracking-wide">
                {step.title}
              </h3>
              <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}