import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';

export default function DContact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-secondary relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-primary/8 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-primary text-sm font-bold uppercase tracking-widest mb-3">Kde nás nájdete</p>
            <h2 className="font-barlow text-5xl md:text-6xl font-black text-white uppercase tracking-tight mb-10">
              Navštívte<br />D-Fitness
            </h2>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-5 bg-black/40 border border-border rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Adresa</p>
                  <p className="text-white font-semibold">Petržalská 12</p>
                  <p className="text-white/60 text-sm">060 01 Kežmarok-Ľubica</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-black/40 border border-border rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Telefón</p>
                  <p className="text-white font-semibold">0915 951 589</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-black/40 border border-border rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Otváracie hodiny</p>
                  <p className="text-white font-semibold">6:00 – 21:00</p>
                  <p className="text-white/60 text-sm">365 dní v roku</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="tel:0915951589"
                className="flex items-center gap-2 px-6 py-3 bg-primary text-white font-bold text-sm uppercase tracking-wider rounded hover:bg-primary/80 hover:shadow-[0_0_20px_rgba(180,30,20,0.5)] transition-all"
              >
                <Phone className="w-4 h-4" />
                Zavolať
              </a>
              <a
                href="https://maps.google.com/?q=Petržalská+12,+060+01+Kežmarok-Ľubica"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 border border-white/20 text-white font-bold text-sm uppercase tracking-wider rounded hover:bg-white/5 hover:border-white/40 transition-all"
              >
                <Navigation className="w-4 h-4" />
                Trasa
              </a>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-xl overflow-hidden h-[420px] lg:h-[500px] border border-border shadow-[0_0_40px_rgba(0,0,0,0.5)]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9!2d20.4340!3d49.1360!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x473e3c0000000001%3A0x0!2sPetržalská+12%2C+Kežmarok!5e0!3m2!1ssk!2ssk!4v1700000000000!5m2!1ssk!2ssk"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(80%) invert(10%)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="D-Fitness poloha"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}