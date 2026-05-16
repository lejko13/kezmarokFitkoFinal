import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation, Mail } from 'lucide-react';
import DNavbar from '../components/dfitness/DNavbar';
import DFooter from '../components/dfitness/DFooter';
import DFloatingAppButton from '../components/dfitness/DFloatingAppButton';

const PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.dfitnesskezmarok&hl=sk';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-black">
      <DNavbar />

      {/* Header */}
      <section className="pt-28 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[400px] bg-primary/8 blur-[150px] rounded-full pointer-events-none" />
        <div className="max-w-[1220px] mx-auto relative">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-primary text-sm font-bold uppercase tracking-widest mb-3">
            Kde nás nájdete
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-barlow text-5xl md:text-7xl font-black text-white uppercase tracking-tight"
          >
            Kontakt
          </motion.h1>
        </div>
      </section>

      {/* Main */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1220px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="space-y-4 mb-10">
                {[
                  { icon: MapPin, label: 'Adresa', content: <><p className="text-white font-semibold">Petržalská 12</p><p className="text-white/60 text-sm">060 01 Kežmarok-Ľubica</p></> },
                  { icon: Phone, label: 'Telefón', content: <a href="tel:0915951589" className="text-white font-semibold hover:text-primary transition-colors">0915 951 589</a> },
                  { icon: Mail, label: 'Email', content: <a href="mailto:smihula.daniel@gmail.com" className="text-white font-semibold hover:text-primary transition-colors break-all">smihula.daniel@gmail.com</a> },
                  { icon: Clock, label: 'Otváracie hodiny', content: <><p className="text-white font-semibold">6:00 – 21:00</p><p className="text-white/60 text-sm">365 dní v roku, vrátane sviatkov</p></> },
                ].map(({ icon: Icon, label, content }) => (
                  <div key={label} className="flex items-start gap-4 p-5 bg-card border border-border rounded-xl hover:border-primary/40 hover:shadow-[0_0_20px_rgba(180,30,20,0.1)] transition-all">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-white/40 text-xs uppercase tracking-widest mb-1">{label}</p>
                      {content}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social + Actions */}
              <div className="space-y-4">
                <div className="flex flex-wrap gap-3">
                  <a
                    href="tel:0915951589"
                    className="flex items-center gap-2 px-6 py-3.5 bg-primary text-white font-bold text-sm uppercase tracking-wider rounded-lg hover:bg-primary/80 hover:shadow-[0_0_25px_rgba(180,30,20,0.5)] transition-all"
                  >
                    <Phone className="w-4 h-4" />
                    Zavolať
                  </a>
                  <a
                    href="https://maps.google.com/?q=Petržalská+12,+060+01+Kežmarok-Ľubica"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3.5 border border-white/20 text-white font-bold text-sm uppercase tracking-wider rounded-lg hover:bg-white/5 hover:border-white/40 transition-all"
                  >
                    <Navigation className="w-4 h-4" />
                    Navigovať
                  </a>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://www.facebook.com/fyziotrener/?locale=sk_SK"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-3 border border-border bg-card rounded-lg hover:border-primary/40 hover:bg-primary/10 transition-all text-sm text-white font-medium"
                  >
                    <svg className="w-4 h-4 text-[#1877f2]" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    Facebook
                  </a>
                  <a
                    href="https://www.instagram.com/dfitness_kezmarok/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-3 border border-border bg-card rounded-lg hover:border-primary/40 hover:bg-primary/10 transition-all text-sm text-white font-medium"
                  >
                    <svg className="w-4 h-4 text-[#e4405f]" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                    Instagram
                  </a>
                </div>

                {/* App CTA */}
                {/* <a
                  href={PLAY_STORE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 bg-primary/10 border border-primary/30 rounded-xl hover:bg-primary/20 hover:border-primary/50 transition-all hover:shadow-[0_0_25px_rgba(180,30,20,0.2)]"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(180,30,20,0.5)]">
                    <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.76a2.2 2.2 0 0 1-1.07-1.98V2.22A2.2 2.2 0 0 1 3.18.24l11.59 11.76-11.59 11.76zM20.5 13.4l-3.03 1.73-2.55-2.59 2.55-2.59L20.5 11.6a1.3 1.3 0 0 1 0 1.8zM5.16 1.19l10.53 10.69L13.1 14.5 5.16 1.19zm0 21.62L13.1 9.5l2.59 2.62L5.16 22.81z"/></svg>
                  </div>
                  <div>
                    <p className="text-white/40 text-[10px] uppercase tracking-widest">Stiahnuť na</p>
                    <p className="text-white font-bold text-sm">Google Play</p>
                  </div>
                </a> */}
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl overflow-hidden h-[500px] border border-border shadow-[0_0_50px_rgba(0,0,0,0.6)]"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9!2d20.4340!3d49.1360!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x473e3c0000000001%3A0x0!2sPetržalská+12%2C+Kežmarok!5e0!3m2!1ssk!2ssk!4v1700000000000!5m2!1ssk!2ssk"
                width="100%"
                height="100%"
                // style={{ border: 0, filter: 'grayscale(80%) invert(10%)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="D-Fitness poloha"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <DFooter />
      <DFloatingAppButton />
    </div>
  );
}