import React from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Smartphone, Clock, ShieldCheck, Star, Users } from 'lucide-react';
import DNavbar from '../components/dfitness/DNavbar';
import DFooter from '../components/dfitness/DFooter';
import DFloatingAppButton from '../components/dfitness/DFloatingAppButton';

const benefits = [
  { icon: Smartphone, title: 'Plne autonómny prístup', desc: 'Žiadna recepcia. Vstup cez mobilnú aplikáciu 365 dní v roku, od 6:00 do 21:00.' },
  { icon: Dumbbell, title: 'Profesionálne vybavenie', desc: 'Stroje Hammer Strength, Technogym a plne vybavená funkčná zóna.' },
  { icon: ShieldCheck, title: 'Fyzioterapia & kondícia', desc: 'Unikátne spojenie fyzioterapeutického prístupu a kondičného cvičenia pod jednou strechou.' },
  { icon: Clock, title: 'Váš čas, vaše pravidlá', desc: 'Cvičte kedy chcete. Ráno, večer, cez víkend — posilňovňa je otvorená vždy.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black ">
      <DNavbar />

      {/* Hero */}
      <section className="pt-28 pb-20 px-4 sm:px-6 lg:px-8  relative overflow-hidden ">
        <div className="absolute top-0 right-0  max-w-7xl h-[400px] bg-primary/8 blur-[150px] rounded-full pointer-events-none" />
        <div className="max-w-[1220px] mx-auto relative">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-primary text-sm font-bold uppercase tracking-widest mb-3">
            O nás
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-barlow text-5xl md:text-7xl font-black text-white uppercase tracking-tight mb-6"
          >
            Iný prístup<br />k <span className="text-primary">fitness</span>
          </motion.h1>
          <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed">
            D-Fitness nie je bežná posilňovňa. Je to autonómne fitness centrum navrhnuté pre ľudí, 
            ktorí chcú cvičiť podľa vlastných podmienok — bez kompromisov a bez zbytočných obmedzení.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-[1220px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-barlow text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-6">
                Náš príbeh
              </h2>
              <div className="space-y-4 text-muted-foreground text-sm leading-relaxed">
                <p>
                  D-Fitness vzniklo s jednoduchou víziou: vytvoriť priestor, kde sa stretáva odbornosť fyzioterapie 
                  s kondičným cvičením na profesionálnej úrovni.
                </p>
                <p>
                  Nachádza sa v Kežmarku-Ľubici a je vybavené strojmi americkej značky <span className="text-white font-semibold">Hammer Strength</span> — 
                  lídra v profesionálnom fitness vybavení. Doplnené o stroje <span className="text-white font-semibold">Technogym</span> a funkčnú zónu.
                </p>
                <p>
                  Vďaka autonómnemu systému vstupu môžete prísť kedykoľvek medzi 6:00 a 21:00 počas celého roka. 
                  Žiadna recepcia, žiadne čakanie — len vy a váš tréning.
                </p>
              </div>

              <div className="mt-8 flex gap-8">
                <div>
                  <p className="font-barlow text-4xl font-black text-primary">5.0</p>
                  <p className="text-white/40 text-xs uppercase tracking-widest mt-1">Hodnotenie</p>
                </div>
                <div>
                  <p className="font-barlow text-4xl font-black text-primary">1800+</p>
                  <p className="text-white/40 text-xs uppercase tracking-widest mt-1">Sledovateľov</p>
                </div>
                <div>
                  <p className="font-barlow text-4xl font-black text-primary">365</p>
                  <p className="text-white/40 text-xs uppercase tracking-widest mt-1">Dní v roku</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-xl overflow-hidden border border-border"
            >
              <img
                src="https://media.base44.com/images/public/69f5d827c5ce0133f44af216/b2a7cc249_Snimkaobrazovky2026-05-14o214343.png"
                alt="D-Fitness recepcia"
                className="w-full h-[400px] object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div className="max-w-[1220px] mx-auto">
          <div className="text-center mb-14">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-barlow text-4xl md:text-5xl font-black text-white uppercase tracking-tight"
            >
              Prečo D-Fitness
            </motion.h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="p-6 bg-card border border-border rounded-xl hover:border-primary/40 transition-all duration-300 hover:shadow-[0_0_25px_rgba(180,30,20,0.12)]"
              >
                <div className="w-11 h-11 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-5">
                  <b.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-base font-bold text-white uppercase tracking-wide mb-2">{b.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-barlow text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-6"
          >
            Pripravení začať?
          </motion.h2>
          <p className="text-muted-foreground mb-8">Vyberte si plán a získajte prístup ešte dnes.</p>
          <a
            href="/clenstvo"
            className="inline-block px-10 py-4 bg-primary text-white font-bold text-sm uppercase tracking-wider rounded hover:bg-primary/80 transition-all hover:shadow-[0_0_30px_rgba(180,30,20,0.6)]"
          >
            Zobraziť členstvá
          </a>
        </div>
      </section>

      <DFooter />
      <DFloatingAppButton />
    </div>
  );
}