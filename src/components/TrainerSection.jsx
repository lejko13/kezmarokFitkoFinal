import React from 'react';
import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';

const TRAINER_IMG = 'https://media.base44.com/images/public/69f5d827c5ce0133f44af216/3f439cd6c_generated_8b84ac82.png';

const specializations = [
  ['Naberanie svalovej hmoty', 'Redukcia telesnej hmotnosti'],
  ['Mobilita a držanie tela', 'Formovanie postavy'],
  ['Stravovacie plány', 'Zdravé stravovanie'],
];

export default function TrainerSection() {
  return (
    <section id="treneri" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-xl overflow-hidden">
              <img src={TRAINER_IMG} alt="Trénerka Michaela" className="w-full h-full object-cover" />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-secondary uppercase tracking-tight">
              Trénerka<br />Michaela
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Michaela je certifikovaná trénerka 1. stupňa so zameraním na ženskú klientelu. Pomáha ženám budovať silu, formovať postavu, zlepšovať kondíciu a vytvárať zdravší životný štýl bez extrémov a zbytočného stresu. Venuje sa aj odbornému vedeniu pri diastáze a posilnení panvového dna.
            </p>
            <p className="mt-4 text-muted-foreground italic leading-relaxed">
              Jej motto: „Pomôžem ti vytvoriť tvoje zdravšie ja po fyzickej aj mentálnej stránke."
            </p>

            {/* Specializations grid */}
            <div className="mt-8 border border-border rounded-lg overflow-hidden">
              {specializations.map((row, i) => (
                <div key={i} className="grid grid-cols-2">
                  {row.map((spec, j) => (
                    <div key={j} className={`p-4 text-sm font-medium text-secondary ${
                      j === 0 ? 'border-r border-border' : ''
                    } ${i < specializations.length - 1 ? 'border-b border-border' : ''} bg-muted/50`}>
                      {spec}
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-2 text-muted-foreground">
              <Instagram className="w-5 h-5" />
              <span className="text-sm font-medium">@michell.coach</span>
            </div>

            <a href="#kontakt" className="mt-6 inline-block px-8 py-3 bg-secondary text-white font-bold text-sm uppercase tracking-wider rounded-md hover:bg-secondary/90 transition-colors">
              Kontaktovať trénerku
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}