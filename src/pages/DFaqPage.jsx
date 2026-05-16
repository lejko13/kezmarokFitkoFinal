import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import DNavbar from '../components/dfitness/DNavbar';
import DFooter from '../components/dfitness/DFooter';
import DFloatingAppButton from '../components/dfitness/DFloatingAppButton';

const faqs = [
  {
    q: 'Ako získam prístup do posilňovne?',
    a: 'Prístup získate cez mobilnú aplikáciu D-Fitness. Po registrácii a zakúpení členstva dostanete digitálny kľúč, ktorý odomkne dvere v čase vašej návštevy. Žiadna recepcia, žiadne kľúče.',
  },
  {
    q: 'Aké sú otváracie hodiny?',
    a: 'D-Fitness je otvorená každý deň od 6:00 do 21:00, vrátane sviatkov – 365 dní v roku. Vstup je autonómny cez mobilnú aplikáciu.',
  },
  {
    q: 'Aké vybavenie je k dispozícii?',
    a: 'Posilňovňa disponuje profesionálnymi strojmi značiek Hammer Strength a Technogym. K dispozícii sú stroje na celé telo, voľné váhy, káblové kladky a kardio stroje.',
  },
  {
    q: 'Akceptujete MultiSport kartu?',
    a: 'Áno! Akceptujeme fyzické, virtuálne aj zahraničné MultiSport karty. Pred vstupom je nutné sa zaregistrovať v aplikácii a priradiť kartu k svojmu účtu.',
  },
  {
    q: 'Ako prebieha platba za členstvo?',
    a: 'Platba prebieha bezpečne online priamo v aplikácii D-Fitness. Môžete si zvoliť mesačné alebo ročné členstvo podľa svojich potrieb.',
  },
  {
    q: 'Je posilňovňa vhodná pre začiatočníkov?',
    a: 'Určite áno! D-Fitness spája kondičné cvičenie s fyzioterapeutickým prístupom. Ak potrebujete poradiť s tréningovým plánom, môžete kontaktovať fyzioterapeuta Daniela Smihulu.',
  },
  {
    q: 'Môžem cvičiť s partnerom alebo priateľom?',
    a: 'Áno, posilňovňa je navrhnutá pre individuálne aj skupinové tréningy. Priestor ponúka dostatok miesta pre viac cvičencov súčasne.',
  },
  {
    q: 'Kde sa posilňovňa nachádza?',
    a: 'D-Fitness sa nachádza na adrese Petržalská 12, 060 01 Kežmarok-Ľubica. Navigáciu nájdete na stránke Kontakt alebo priamo v aplikácii.',
  },
  {
    q: 'Čo ak zabudnem heslo alebo mám problém s aplikáciou?',
    a: 'Kontaktujte nás na tel. čísle 0915 951 589 alebo e-mailom na smihula.daniel@gmail.com. Radi vám pomôžeme čo najskôr.',
  },
];

function FaqItem({ item, index }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={`border-b border-white/8 last:border-0 transition-colors ${open ? 'bg-white/2' : ''}`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-5 text-left gap-4 group"
      >
        <span className={`font-semibold text-base transition-colors ${open ? 'text-primary' : 'text-white/85 group-hover:text-white'}`}>
          {item.q}
        </span>
        <div className={`w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0 transition-all duration-300 ${open ? 'border-primary bg-primary/20 rotate-180' : 'border-white/20 group-hover:border-primary/50'}`}>
          <ChevronDown className={`w-3.5 h-3.5 transition-colors ${open ? 'text-primary' : 'text-white/50'}`} />
        </div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-muted-foreground leading-relaxed text-sm">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function DFaqPage() {
  return (
    <div className="min-h-screen bg-black">
      <DNavbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/10 blur-[120px] rounded-full" />
        </div>
        <div className="max-w-3xl mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full border border-primary/40 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-5">
              Otázky & Odpovede
            </span>
            <h1 className="font-barlow text-5xl md:text-7xl font-black text-white uppercase tracking-tight leading-tight mb-4">
              Časté<br />
              <span className="text-primary drop-shadow-[0_0_30px_rgba(200,40,20,0.6)]">otázky</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Všetko, čo potrebujete vedieť o D-Fitness Kežmarok a autonómnom prístupe.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ List */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-card border border-border rounded-2xl px-6 md:px-10 divide-y divide-white/5">
            {faqs.map((item, i) => (
              <FaqItem key={i} item={item} index={i} />
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center p-8 border border-white/8 rounded-2xl bg-white/2"
          >
            <p className="text-white/60 mb-2 text-sm">Nenašli ste odpoveď na svoju otázku?</p>
            <p className="text-white font-semibold mb-6">Kontaktujte nás priamo a radi vám pomôžeme.</p>
            <a
              href="mailto:smihula.daniel@gmail.com"
              className="inline-block px-8 py-3.5 bg-primary text-white font-bold text-sm uppercase tracking-wider rounded-lg hover:bg-primary/80 hover:shadow-[0_0_30px_rgba(180,30,20,0.5)] transition-all active:scale-95"
            >
              Napísať e-mail
            </a>
          </motion.div>
        </div>
      </section>

      <DFooter />
      <DFloatingAppButton />
    </div>
  );
}