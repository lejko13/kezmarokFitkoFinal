import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Target, TrendingUp, Zap, ChevronDown, ChevronUp } from 'lucide-react';
import DNavbar from '../components/dfitness/DNavbar';
import DFooter from '../components/dfitness/DFooter';
import DFloatingAppButton from '../components/dfitness/DFloatingAppButton';

const categories = [
  {
    icon: Flame,
    title: 'Kardio & Vytrvalosť',
    tag: 'Začiatočník → Pokročilý',
    desc: 'Bežecké pásy, eliptické trenažéry a stacionárne bicykle Technogym pre efektívne spaľovanie a kondičný rozvoj.',
    exercises: ['Intervalový beh (HIIT)', 'Pomalý kardio tréning (LISS)', 'Eliptický cross-tréner', 'Stacionárny bicykel'],
  },
  {
    icon: Target,
    title: 'Silový tréning',
    tag: 'Začiatočník → Pokročilý',
    desc: 'Profesionálne stroje Hammer Strength a voľné váhy pre rozvoj sily a svalovej hmoty.',
    exercises: ['Bench press', 'Squaty a drepy', 'Hammer Strength stroje', 'Voľné váhy – sada 2–50 kg'],
  },
  {
    icon: Zap,
    title: 'Funkčný tréning',
    tag: 'Stredne pokročilý',
    desc: 'Funkčná zóna s kettlebells, TRX závesným systémom a doplnkovým náradím pre komplexný pohybový rozvoj.',
    exercises: ['Kettlebell swings', 'TRX suspenzný tréning', 'Core stabilita', 'Pohybová mobilita'],
  },
  {
    icon: TrendingUp,
    title: 'Fitness Bootcamp',
    tag: 'Stredne pokročilý → Pokročilý',
    desc: 'Intenzívny skupinový program kombinácie silového a kardio tréningu s jasným cieľom: výsledky za čo najkratší čas.',
    exercises: ['Kruhový tréning (Circuit)', 'AMRAP tréning', 'Tabata protokol', 'Full-body conditioning'],
  },
];

const levels = [
  {
    level: 'Začiatočník',
    weeks: '4–8 týždňov',
    desc: 'Ideálne pre tých, ktorí práve začínajú. Zamerajte sa na správnu techniku, základné pohybové vzory a budovanie návyku.',
    steps: ['2–3 tréningy/týždeň', 'Strojový silový tréning', '20 min kardio po každom tréningu', 'Strečing a mobilita'],
  },
  {
    level: 'Stredne pokročilý',
    weeks: '8–16 týždňov',
    desc: 'Pre cvičencov s základnými skúsenosťami. Zvýšte intenzitu, pridajte objem a začnite periodizovať tréning.',
    steps: ['3–4 tréningy/týždeň', 'Kombinácia strojov a voľných váh', 'HIIT kardio 2× týždeň', 'Funkčná zóna'],
  },
  {
    level: 'Pokročilý',
    weeks: '16+ týždňov',
    desc: 'Pre skúsených cvičencov s jasnými cieľmi. Plná sloboda vybavenia, maximálna intenzita, pokročilé techniky.',
    steps: ['4–6 tréningov/týždeň', 'Hammer Strength program', 'Periodizácia objemu & sily', 'Fitness Bootcamp'],
  },
];

function AccordionItem({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`border rounded-xl overflow-hidden transition-all duration-300 ${open ? 'border-primary/50' : 'border-border'}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-white/2 transition-colors"
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
            <item.icon className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-white font-bold text-base">{item.title}</h3>
            <span className="text-xs text-primary/70 font-medium">{item.tag}</span>
          </div>
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-white/40" /> : <ChevronDown className="w-4 h-4 text-white/40" />}
      </button>
      {open && (
        <div className="px-6 pb-6 border-t border-border">
          <p className="text-muted-foreground text-sm leading-relaxed mt-4 mb-4">{item.desc}</p>
          <div className="grid sm:grid-cols-2 gap-2">
            {item.exercises.map(ex => (
              <div key={ex} className="flex items-center gap-2 text-sm text-white/60">
                <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                {ex}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function WorkoutsPage() {
  return (
    <div className="min-h-screen bg-black">
      <DNavbar />

      {/* Header */}
      <section className="pt-28 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[400px] bg-primary/8 blur-[150px] rounded-full pointer-events-none" />
        <div className="max-w-[1220px] mx-auto relative">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-primary text-sm font-bold uppercase tracking-widest mb-3">
            Tréningy & Programy
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-barlow text-5xl md:text-7xl font-black text-white uppercase tracking-tight mb-4"
          >
            Vaše tréningy.<br /><span className="text-primary">Vaše výsledky.</span>
          </motion.h1>
          <p className="text-muted-foreground max-w-xl text-lg">
            Od prvého dňa po pokročilý výkon — D-Fitness má vybavenie a priestor pre každú úroveň.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-barlow text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-8">
            Tréningové kategórie
          </h2>
          <div className="space-y-3">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <AccordionItem item={cat} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Levels */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-[1220px] mx-auto">
          <div className="mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-barlow text-4xl md:text-5xl font-black text-white uppercase tracking-tight"
            >
              Úrovne tréningu
            </motion.h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {levels.map((lv, i) => (
              <motion.div
                key={lv.level}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="p-7 bg-card border border-border rounded-xl hover:border-primary/40 transition-all duration-300 hover:shadow-[0_0_25px_rgba(180,30,20,0.12)]"
              >
                <span className="inline-block px-3 py-1 bg-primary/15 border border-primary/25 rounded text-primary text-xs font-bold uppercase tracking-wide mb-4">
                  {lv.level}
                </span>
                <p className="text-white/30 text-xs mb-3">{lv.weeks}</p>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">{lv.desc}</p>
                <ul className="space-y-2">
                  {lv.steps.map(s => (
                    <li key={s} className="flex items-center gap-2 text-sm text-white/60">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bootcamp CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-primary/15 border border-primary/30 rounded-full text-primary text-xs font-bold uppercase tracking-wider mb-6">
            <Flame className="w-3 h-3" /> Fitness Bootcamp
          </span>
          <h2 className="font-barlow text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-4">
            Skupinový tréning<br />pre maximálne výsledky
          </h2>
          <p className="text-muted-foreground mb-8">
            Fitness Bootcamp je intenzívny program, ktorý kombinuje silový a kardio tréning. 
            Dostupný pre členov s mesačnou alebo ročnou permanentkou.
          </p>
          <a
            href="/clenstvo"
            className="inline-block px-10 py-4 bg-primary text-white font-bold text-sm uppercase tracking-wider rounded hover:bg-primary/80 transition-all hover:shadow-[0_0_30px_rgba(180,30,20,0.6)]"
          >
            Získať prístup
          </a>
        </div>
      </section>

      <DFooter />
      <DFloatingAppButton />
    </div>
  );
}