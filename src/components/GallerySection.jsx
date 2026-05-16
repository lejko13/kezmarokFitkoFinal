import React from 'react';
import { motion } from 'framer-motion';

const images = [
  { src: 'https://media.base44.com/images/public/69f5d827c5ce0133f44af216/c3c17014a_generated_6490c03c.png', alt: 'Posilňovňa vybavenie', span: 'col-span-2 row-span-2' },
  { src: 'https://media.base44.com/images/public/69f5d827c5ce0133f44af216/4c2942bb4_generated_f4a5516f.png', alt: 'Činky', span: 'col-span-1 row-span-1' },
  { src: 'https://media.base44.com/images/public/69f5d827c5ce0133f44af216/36702b38f_generated_cefff376.png', alt: 'Činkový stojan', span: 'col-span-1 row-span-1' },
  { src: 'https://media.base44.com/images/public/69f5d827c5ce0133f44af216/2dcc56ff7_generated_735ce70b.png', alt: 'Tréning', span: 'col-span-1 row-span-1' },
  { src: 'https://media.base44.com/images/public/69f5d827c5ce0133f44af216/f20180d64_generated_b29b0a83.png', alt: 'Kardio zóna', span: 'col-span-1 row-span-1' },
  { src: 'https://media.base44.com/images/public/69f5d827c5ce0133f44af216/dbd0d5404_generated_7aebc29b.png', alt: 'Prevádzka', span: 'col-span-1 row-span-1' },
  { src: 'https://media.base44.com/images/public/69f5d827c5ce0133f44af216/78c6f487d_generated_48aabe3c.png', alt: 'Sprchy', span: 'col-span-1 row-span-1' },
];

export default function GallerySection() {
  return (
    <section id="galeria" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-14">
          <h2 className="text-4xl md:text-5xl font-black text-secondary uppercase tracking-tight">
            Galéria
          </h2>
          <p className="text-muted-foreground max-w-md text-base leading-relaxed">
            Pozrite si reálne priestory Cvič Sám. Čisté vybavenie, súkromie a tréningové zóny pripravené presne na váš rezervovaný čas.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[200px]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={`${img.span} rounded-xl overflow-hidden group cursor-pointer`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}