import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="kontakt" className="py-20 md:py-28 bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">
              Kontakt
            </h2>

            <div className="mt-10 space-y-8">
              <div>
                <p className="text-white/50 text-sm mb-1">Email</p>
                <p className="font-semibold flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  cvicsamgym@gmail.com
                </p>
              </div>
              <div>
                <p className="text-white/50 text-sm mb-1">Telefón</p>
                <p className="font-semibold flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" />
                  0948 939 074
                </p>
              </div>
              <div>
                <p className="text-white/50 text-sm mb-1">Prevádzka Martina Benku</p>
                <p className="font-semibold flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  Martina Benku 7887/1A, 080 01 Prešov
                </p>
              </div>
              <div>
                <p className="text-white/50 text-sm mb-1">Prevádzka Šváby</p>
                <p className="font-semibold flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  Švábska 41/A, 080 05 Prešov
                </p>
              </div>
            </div>

            <div className="mt-10 flex gap-3">
              <a href="#" className="px-5 py-2.5 bg-primary text-secondary font-bold text-sm uppercase tracking-wider rounded-md hover:bg-primary/90 transition-colors">
                Facebook
              </a>
              <a href="#" className="px-5 py-2.5 bg-primary text-secondary font-bold text-sm uppercase tracking-wider rounded-md hover:bg-primary/90 transition-colors">
                Instagram
              </a>
              <a href="#" className="px-5 py-2.5 bg-primary text-secondary font-bold text-sm uppercase tracking-wider rounded-md hover:bg-primary/90 transition-colors">
                TikTok
              </a>
            </div>
          </motion.div>

          {/* Map placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-xl overflow-hidden h-[400px] lg:h-full min-h-[350px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2618.7!2d21.2377!3d48.9936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDjCsDU5JzM3LjAiTiAyMcKwMTQnMTUuNyJF!5e0!3m2!1ssk!2ssk!4v1700000000000!5m2!1ssk!2ssk"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa prevádzok Cvič Sám"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}