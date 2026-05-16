import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Smartphone, CreditCard, Info } from 'lucide-react';

export default function DMultiSport() {
  return (
    <section id="multisport" className="py-24 md:py-32 bg-black relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-primary/8 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-primary text-sm font-bold uppercase tracking-widest mb-3">MultiSport</p>
            <h2 className="font-barlow text-5xl md:text-6xl font-black text-white uppercase tracking-tight mb-6">
              Akceptujeme<br />
              <span className="text-primary">MultiSport</span><br />
              Karty
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed mb-8">
              D-Fitness je hrdým partnerom programu MultiSport. Akceptujeme aj karty vydané v zahraničí. 
              Vstup je možný s plastovou aj virtuálnou kartou v mobilnej aplikácii.
            </p>

            <div className="space-y-4">
              {[
                { icon: CreditCard, text: 'Plastová karta MultiSport + doklad totožnosti s fotografiou' },
                { icon: Smartphone, text: 'Virtuálna karta MultiSport v mobilnej aplikácii' },
                { icon: CheckCircle, text: 'Akceptujeme karty vydané v zahraničí' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 bg-card border border-border rounded-xl">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed pt-1">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-start gap-3 p-4 bg-primary/10 border border-primary/20 rounded-xl">
              <Info className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-white/60 text-xs leading-relaxed">
                Aktuálne otváracie hodiny a ponuku aktivít si odporúčame overiť priamo u nás. 
                Vstupy a permanentky je možné zakúpiť cez aplikáciu <span className="text-primary font-semibold">D-Fitness Kežmarok</span>.
              </p>
            </div>
          </motion.div>

          {/* Right – activity cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <p className="text-white/40 text-xs uppercase tracking-widest mb-6">Aktivity</p>
            {[
              {
                tag: 'Classic',
                title: 'Posilňovňa – Classic',
                desc: 'Plný prístup ku všetkým zariadeniam vrátane strojov Hammer Strength, Technogym a funkčnej zóny.',
                price: 'MultiSport Classic',
              },
              {
                tag: 'Basic',
                title: 'Posilňovňa – Basic',
                desc: 'Základný vstup s prístupom k hlavnej posilňovacieho priestoru s profesionálnym vybavením.',
                price: 'MultiSport Basic',
              },
            ].map((card, i) => (
              <div
                key={i}
                className="p-6 bg-card border border-border rounded-xl hover:border-primary/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(180,30,20,0.12)]"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 bg-primary/15 border border-primary/25 rounded text-primary text-xs font-bold uppercase tracking-wide">
                    {card.tag}
                  </span>
                  <span className="text-white/30 text-xs">{card.price}</span>
                </div>
                <h3 className="text-white font-bold text-base mb-2">{card.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{card.desc}</p>
                <div className="mt-4 flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-primary" />
                  <span className="text-white/40 text-xs">Vybavenie k dispozícii</span>
                </div>
              </div>
            ))}

            <div className="p-5 bg-primary/10 border border-primary/20 rounded-xl text-center">
              <p className="text-white/60 text-sm mb-3">Nie ste držiteľom karty MultiSport?</p>
              <a
                href="#membership"
                className="inline-block px-6 py-2.5 bg-primary text-white font-bold text-sm uppercase tracking-wider rounded hover:bg-primary/80 transition-all hover:shadow-[0_0_20px_rgba(180,30,20,0.4)]"
              >
                Zobraziť členstvá
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}