import React from 'react';
import { motion } from 'framer-motion';
import { User, Dumbbell, Baby, Users } from 'lucide-react';

const IMAGES = {
  gym1: 'https://media.base44.com/images/public/69f5d827c5ce0133f44af216/c3c17014a_generated_6490c03c.png',
  gym2: 'https://media.base44.com/images/public/69f5d827c5ce0133f44af216/4c2942bb4_generated_f4a5516f.png',
  gym3: 'https://media.base44.com/images/public/69f5d827c5ce0133f44af216/36702b38f_generated_cefff376.png',
  gym4: 'https://media.base44.com/images/public/69f5d827c5ce0133f44af216/2dcc56ff7_generated_735ce70b.png',
};

const reasons = [
  {
    icon: User,
    title: 'FITKO LEN PRE VÁS',
    desc: 'Cvičíte úplne sami, s trénerom alebo maximálne s dvoma kamarátmi. Žiadny hluk, žiadne pohľady z okolia, iba súkromie a pokoj na tréning.',
    img: IMAGES.gym1,
  },
  {
    icon: Dumbbell,
    title: 'MODERNÉ VYBAVENIE',
    desc: 'K dispozícii sú kvalitné stroje, činky a pomôcky pre rôzne typy tréningov. Nechýba ani kávovar na chvíľu oddychu po tréningu.',
    img: IMAGES.gym2,
  },
  {
    icon: Baby,
    title: 'AJ PRE RODIČOV S DEŤMI',
    desc: 'Deti si môžete vziať so sebou. Priestor je súkromný, pohodlný a bez cudzích ľudí, takže si zacvičíte pokojnejšie a bez zbytočných starostí.',
    img: IMAGES.gym3,
  },
  {
    icon: Users,
    title: 'TRAJA ZA CENU JEDNÉHO',
    desc: 'So sebou môžete vziať partnera, priateľov alebo osobného trénera. Za ďalšie osoby neplatíte žiadne dodatočné poplatky.',
    img: IMAGES.gym4,
  },
];

export default function WhyCvicSam() {
  return (
    <section className="py-20 md:py-28 bg-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-14">
          <h2 className="text-4xl md:text-5xl font-black text-secondary uppercase tracking-tight">
            Prečo Cvič Sám?
          </h2>
          <p className="text-muted-foreground max-w-md text-base leading-relaxed">
            Súkromný priestor mení celý tréning. Prídete vo vlastnom čase, cvičíte bez davov a priestor využijete presne tak, ako potrebujete.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative group rounded-xl overflow-hidden h-80 sm:h-96"
            >
              <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end p-6">
                <div className="w-10 h-10 rounded-lg bg-primary/90 flex items-center justify-center mb-3">
                  <item.icon className="w-5 h-5 text-secondary" />
                </div>
                <h3 className="text-lg font-black text-white uppercase tracking-wide">{item.title}</h3>
                <p className="mt-2 text-white/70 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}