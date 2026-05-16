import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import FooterSection from '../components/FooterSection';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    q: 'Ako si rezervujem termín?',
    a: 'Rezerváciu vykonáte priamo cez aplikáciu Gymify. Stačí si vytvoriť účet, zvoliť prevádzku Cvič Sám, vybrať voľný čas a potvrdiť rezerváciu. Celý proces trvá menej ako 2 minúty.',
  },
  {
    q: 'Ako sa dostanem do fitka?',
    a: 'V čase vašej rezervácie otvoríte dvere pomocou QR kódu z aplikácie Gymify. Žiadne kľúče, žiadna obsluha – vstup je plne automatizovaný.',
  },
  {
    q: 'Koľko ľudí môže cvičiť naraz?',
    a: 'Maximálne 3 osoby. Za ďalšie osoby neplatíte žiadne dodatočné poplatky – môžete si so sebou vziať partnera, priateľa alebo osobného trénera.',
  },
  {
    q: 'Ako dlho trvá jeden tréningový slot?',
    a: 'Každý tréningový slot trvá 75 minút. Po uplynutí tejto doby sa priestor automaticky uzamkne.',
  },
  {
    q: 'Môžem si vziať so sebou dieťa?',
    a: 'Áno! Priestor je súkromný a pohodlný, takže si môžete dieťa vziať so sebou bez obáv z cudzích ľudí.',
  },
  {
    q: 'Ako prebieha platba?',
    a: 'Platba prebieha bezpečne online platobnou kartou priamo cez aplikáciu Gymify. Môžete si kúpiť jednorazový vstup alebo výhodný balík vstupov.',
  },
  {
    q: 'Čo ak musím zrušiť rezerváciu?',
    a: 'Rezerváciu môžete zrušiť alebo zmeniť priamo v aplikácii Gymify. Odporúčame tak urobiť aspoň 2 hodiny pred začiatkom tréningu.',
  },
  {
    q: 'Je v priestore dostupná sprcha alebo šatňa?',
    a: 'Áno, v priestoroch je k dispozícii šatňa a sprcha. Všetko je čisté a pripravené na váš príchod.',
  },
  {
    q: 'Aké vybavenie je k dispozícii?',
    a: 'K dispozícii sú kvalitné stroje, činky a pomôcky pre rôzne typy tréningov vrátane káblovej veže, nastaviteľných lavíc a kompletnej sady čínok. Nechýba ani kávovar.',
  },
];

function FaqItem({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-5 text-left gap-4"
      >
        <span className="font-bold text-secondary text-base">{item.q}</span>
        <ChevronDown className={`w-5 h-5 text-primary flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-muted-foreground leading-relaxed">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <p className="text-primary text-sm font-bold uppercase tracking-widest mb-3">Otázky a odpovede</p>
        <h1 className="text-4xl md:text-5xl font-black text-secondary uppercase tracking-tight mb-4">FAQ</h1>
        <p className="text-muted-foreground text-lg mb-12">
          Odpovede na najčastejšie otázky o fungovaní Cvič Sám.
        </p>

        <div className="bg-white rounded-2xl shadow-sm border border-border px-6 md:px-10">
          {faqs.map((item, i) => (
            <FaqItem key={i} item={item} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Nenašli ste odpoveď na svoju otázku?</p>
          <a href="mailto:cvicsamgym@gmail.com" className="px-8 py-3 bg-primary text-secondary font-bold text-sm uppercase tracking-wider rounded-md hover:bg-primary/90 transition-colors inline-block">
            Napíšte nám
          </a>
        </div>
      </div>
      <FooterSection />
    </div>
  );
}