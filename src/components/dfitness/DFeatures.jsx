import React from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Smartphone, CreditCard, Clock, ShieldCheck, Users } from 'lucide-react';

const features = [
  {
    icon: Dumbbell,
    title: 'Hammer Strength',
    desc: 'Profesionálne stroje americkej značky Hammer Strength — špičková kvalita pre maximálny výkon.',
  },
  {
    icon: Dumbbell,
    title: 'Technogym & Funkčná zóna',
    desc: 'Stroje Technogym a plne vybavená funkčná zóna pre rôznorodé tréningové programy.',
  },
  {
    icon: Smartphone,
    title: 'Mobilný vstup',
    desc: 'Váš telefón je váš kľúč. Odomknite dvere, spravujte vstupy a sledujte tréningy — všetko z jednej aplikácie.',
  },
  {
    icon: CreditCard,
    title: 'MultiSport akceptovaný',
    desc: 'Akceptujeme karty MultiSport vrátane kariet vydaných v zahraničí — plastové aj virtuálne.',
  },
  {
    icon: Clock,
    title: 'Bez čakania',
    desc: 'Žiadna recepcia, žiadne rady. Príďte, odomknite a cvičte v plnom súkromí bez prerušení.',
  },
  {
    icon: ShieldCheck,
    title: 'Otvorené 365 dní',
    desc: 'Každý deň v roku, od 6:00 do 21:00. Sviatky, víkendy, zlé počasie — sme tu vždy pre vás.',
  },
];

export default function DFeatures() {
  return (
    <section id="features" className="py-24 md:py-32 bg-secondary relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-primary text-sm font-bold uppercase tracking-widest mb-3"
            >
              Prečo D-Fitness
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-barlow text-5xl md:text-6xl font-black text-white uppercase tracking-tight"
            >
              Iné. Lepšie.<br />Profesionálne.
            </motion.h2>
          </div>
          <p className="text-muted-foreground max-w-sm text-sm leading-relaxed md:text-right">
            Plne autonómny fitness zážitok navrhnutý okolo vášho životného štýlu — nie otváracích hodín.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group p-6 bg-black/50 border border-border rounded-xl hover:border-primary/40 transition-all duration-300 hover:shadow-[0_0_25px_rgba(180,30,20,0.12)] cursor-default"
            >
              <div className="w-11 h-11 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <f.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-base font-bold text-white uppercase tracking-wide mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}