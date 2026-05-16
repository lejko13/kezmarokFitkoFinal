import React from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, CreditCard, Smartphone, ShieldCheck, ArrowRight } from 'lucide-react';
import DAppButtons from '../components/dfitness/DAppButtons';
import DNavbar from '../components/dfitness/DNavbar';
import DFooter from '../components/dfitness/DFooter';
import DFloatingAppButton from '../components/dfitness/DFloatingAppButton';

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
    cta: 'Začať dnes',
    highlight: true,
  },
  {
    name: 'Ročná permanentka',
    price: '249',
    unit: '/ rok',
    desc: 'Najlepšia hodnota pre serióznych cvičencov.',
    features: ['Neobmedzené vstupy (6:00–21:00)', 'Prístup ku všetkým zariadeniam', 'Mobilný vstup', 'Šatňa k dispozícii', 'MultiSport kompatibilné', 'Prístup na Fitness Bootcamp', 'Prioritná podpora'],
    cta: 'Začať dnes',
    highlight: false,
  },
];

const perks = [
  { icon: CreditCard, title: 'MultiSport akceptovaný', desc: 'Akceptujeme Classic aj Basic vrátane kariet zo zahraničia.' },
  { icon: Smartphone, title: 'Kúpa cez aplikáciu', desc: 'Vstupy a permanentky zakúpite priamo cez aplikáciu D-Fitness Kežmarok.' },
  { icon: ShieldCheck, title: 'Bez záväzkov', desc: 'Mesačná permanentka bez viazanosti. Zrušiť môžete kedykoľvek.' },
];

export default function MembershipPage() {
  return (
    <div className="min-h-screen bg-black">
      <DNavbar />

      {/* Header */}
      <section className="pt-28 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-primary/12 blur-[130px] rounded-full" />
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/6 blur-[100px] rounded-full" />
        </div>
        <div className="max-w-7xl mx-auto text-center relative">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-primary text-sm font-bold uppercase tracking-widest mb-3">
            Členstvá a vstupy
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-barlow text-5xl md:text-7xl font-black text-white uppercase tracking-tight mb-4"
          >
            Staňte sa členom<br />
            <span className="text-primary drop-shadow-[0_0_25px_rgba(200,40,20,0.5)]">D-Fitness</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto text-base leading-relaxed"
          >
            Získajte prístup k modernému fitness centru, profesionálnemu vybaveniu, personalizovaným tréningovým plánom 
            a komunite zameranej na výsledky.
          </motion.p>
        </div>
      </section>

      {/* Plans */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative rounded-2xl border p-8 flex flex-col ${
                  plan.highlight
                    ? 'bg-card border-primary shadow-[0_0_50px_rgba(180,30,20,0.3)]'
                    : 'bg-card border-border hover:border-primary/30 hover:shadow-[0_0_25px_rgba(180,30,20,0.1)]'
                } transition-all duration-300`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1 bg-primary rounded-full text-white text-xs font-bold uppercase tracking-wider shadow-[0_0_15px_rgba(180,30,20,0.5)]">
                      <Zap className="w-3 h-3" /> Najpopulárnejší
                    </span>
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-3">{plan.name}</h3>
                  <div className="flex items-end gap-1">
                    <span className="font-barlow text-6xl font-black text-white leading-none drop-shadow-[0_0_20px_rgba(200,40,20,0.2)]">€{plan.price}</span>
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
                  href="https://play.google.com/store/apps/details?id=com.dfitnesskezmarok&hl=sk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-center gap-2 py-3.5 rounded-lg font-bold text-sm uppercase tracking-wider transition-all ${
                    plan.highlight
                      ? 'bg-primary text-white hover:bg-primary/80 hover:shadow-[0_0_25px_rgba(180,30,20,0.5)]'
                      : 'border border-white/20 text-white hover:bg-white/5 hover:border-white/40'
                  }`}
                >
                  {plan.cta} <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-5xl mx-auto grid sm:grid-cols-3 gap-6">
          {perks.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex items-start gap-4 p-5 bg-black/40 border border-border rounded-xl hover:border-primary/30 transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                <p.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-white font-bold text-sm mb-1">{p.title}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* App Download CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-black relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[250px] bg-primary/15 blur-[110px] rounded-full" />
        </div>
        <div className="max-w-3xl mx-auto text-center relative">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-barlow text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-4"
          >
            Odomknite prístup<br />
            <span className="text-primary drop-shadow-[0_0_25px_rgba(200,40,20,0.5)]">ešte dnes</span>
          </motion.h2>
          <p className="text-muted-foreground mb-10">Stiahnite si aplikáciu D-Fitness Kežmarok a začnite cvičiť bez obmedzení.</p>
          <div className="flex justify-center">
            <DAppButtons variant="primary" size="lg" />
          </div>
        </div>
      </section>

      <DFooter />
      <DFloatingAppButton />
    </div>
  );
}