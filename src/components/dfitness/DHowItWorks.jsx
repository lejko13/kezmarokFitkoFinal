import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Smartphone, Zap } from 'lucide-react';

const steps = [
  {
    num: '01',
    icon: UserPlus,
    title: 'Registrácia online',
    desc: 'Zaregistrujte sa cez našu aplikáciu D-Fitness Kežmarok za pár minút. Vyberte členský plán a dokončite profil — žiadne papiere, žiadne čakanie.',
  },
  {
    num: '02',
    icon: Smartphone,
    title: 'Mobilný prístup',
    desc: 'Ihneď po registrácii dostanete digitálne prístupové údaje do mobilu. Váš smartfón je váš kľúč do posilňovne — kedykoľvek a každý deň.',
  },
  {
    num: '03',
    icon: Zap,
    title: 'Začnite trénovať',
    desc: 'Príďte, odomknite dvere cez aplikáciu a cvičte. Bez recepcie, bez prerušení. Len vy a profesionálne vybavenie.',
  },
];

export default function DHowItWorks() {
  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-primary text-sm font-bold uppercase tracking-widest mb-3"
          >
            Jednoduchý proces
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-barlow text-5xl md:text-6xl font-black text-white uppercase tracking-tight"
          >
            Ako to funguje
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group relative p-8 bg-card border border-border rounded-xl hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(180,30,20,0.15)]"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="font-barlow text-5xl font-black text-primary/20 group-hover:text-primary/40 transition-colors leading-none">
                  {step.num}
                </span>
                <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <step.icon className="w-5 h-5 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white uppercase tracking-wide mb-3">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}