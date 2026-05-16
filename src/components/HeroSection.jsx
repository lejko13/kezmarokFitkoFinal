import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const HERO_IMG = 'https://media.base44.com/images/public/69f5d827c5ce0133f44af216/053ad97bd_generated_88efc810.png';

export default function HeroSection() {
  return (
    <section id="domov" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={HERO_IMG} alt="Cvič Sám posilňovňa" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <div className="grid lg:grid-cols-5 gap-8 items-center">
          {/* Left Content */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight uppercase">
                Súkromná<br />
                posilňovňa iba<br />
                pre vás
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-8 text-white/70 text-lg max-w-xl leading-relaxed"
            >
              Rezervujete si termín, otvoríte dvere cez aplikáciu a celý priestor máte len pre seba.
              Bez čakania na stroje, bez preplnenej šatne a bez rušivých pohľadov.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <a href="#cennik" className="px-8 py-4 bg-primary text-secondary font-bold text-sm uppercase tracking-wider rounded-md hover:bg-primary/90 transition-colors">
                Rezervovať Martina Benku
              </a>
              <a href="#cennik" className="px-8 py-4 border-2 border-white text-white font-bold text-sm uppercase tracking-wider rounded-md hover:bg-white/10 transition-colors">
                Rezervovať Šváby
              </a>
            </motion.div>
          </div>

          {/* Right Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-2 hidden lg:block"
          >
            <div className="bg-white p-8 rounded-lg shadow-2xl">
              <h3 className="text-2xl md:text-3xl font-black text-secondary uppercase leading-tight">
                75 minút. Vlastný čas. Vlastný priestor.
              </h3>
              <p className="mt-4 text-muted-foreground text-sm leading-relaxed">
                Ideálne na samostatný tréning, tréning vo dvojici alebo tréning s osobným trénerom.
              </p>
              <div className="mt-6 space-y-3">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground text-sm">Rezervácia</span>
                  <span className="font-semibold text-secondary text-sm">Gymify</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground text-sm">Vstup</span>
                  <span className="font-semibold text-secondary text-sm">QR kód</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-muted-foreground text-sm">Miesto</span>
                  <span className="font-semibold text-secondary text-sm">Prešov</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50"
      >
        <ChevronDown className="w-8 h-8" />
      </motion.div>
    </section>
  );
}