import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import FooterSection from '../components/FooterSection';
import { MapPin, Clock, QrCode, Users } from 'lucide-react';

const gymData = {
  'martina-benku': {
    name: 'CVIČ SÁM – Martina Benku',
    address: 'Martina Benku 7887/1A, 080 01 Prešov',
    desc: 'Hlavná prevádzka s priamou rezerváciou cez Gymify. Moderné vybavenie, čisté priestory a plné súkromie počas vášho 75-minútového tréningu.',
    img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1400&q=80',
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2618.7!2d21.2377!3d48.9936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x473ee5a6de89f50d%3A0x4e8d53ba2d3e5d90!2sMartina+Benko!5e0!3m2!1ssk!2ssk!4v1700000000000!5m2!1ssk!2ssk',
  },
  'svaby': {
    name: 'CVIČ SÁM – Šváby',
    address: 'Švábska 41/A, 080 05 Prešov',
    desc: 'Druhá prevádzka pre tréning v súkromnom režime. Ideálna poloha v časti Šváby s výbornou dostupnosťou a parkovaním priamo pred fitkom.',
    img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1400&q=80',
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2619.5!2d21.2200!3d48.9800!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDjCsDU4JzQ4LjAiTiAyMcKwMTMnMTIuMCJF!5e0!3m2!1ssk!2ssk!4v1700000000000!5m2!1ssk!2ssk',
  },
  'hronska-ke': {
    name: 'CVIČ SÁM – Hronská KE',
    address: 'Hronská ul., Košice',
    desc: 'Najnovšia prevádzka v Košiciach. Rovnaký štandard súkromného tréningu, rovnaké vybavenie. Rezervujte cez Gymify a príďte cvičiť vo svojom čase.',
    img: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1400&q=80',
    mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2630.0!2d21.2500!3d48.7200!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDjCsDQzJzEyLjAiTiAyMcKwMTUnMDAuMCJF!5e0!3m2!1ssk!2ssk!4v1700000000000!5m2!1ssk!2ssk',
  },
};

const features = [
  { icon: Clock, label: '75-minútový slot' },
  { icon: QrCode, label: 'Vstup cez QR kód' },
  { icon: Users, label: 'Max 3 osoby' },
  { icon: MapPin, label: 'Parkovanie zdarma' },
];

export default function GymPage() {
  const { slug } = useParams();
  const gym = gymData[slug];

  if (!gym) {
    return (
      <div className="min-h-screen bg-accent flex items-center justify-center">
        <Navbar />
        <div className="text-center">
          <h1 className="text-3xl font-black text-secondary">Prevádzka nenájdená</h1>
          <Link to="/" className="mt-4 inline-block text-primary underline">Späť na hlavnú stránku</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <img src={gym.img} alt={gym.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 w-full">
            <p className="text-primary text-sm font-bold uppercase tracking-widest mb-2">Prevádzka</p>
            <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tight">{gym.name}</h1>
            <p className="mt-2 text-white/60 flex items-center gap-2">
              <MapPin className="w-4 h-4" /> {gym.address}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info */}
          <div>
            <p className="text-muted-foreground text-lg leading-relaxed">{gym.desc}</p>

            <div className="mt-10 grid grid-cols-2 gap-4">
              {features.map((f, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-muted rounded-xl">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                    <f.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-semibold text-secondary">{f.label}</span>
                </div>
              ))}
            </div>

            <a
              href="https://gymify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-block px-10 py-4 bg-primary text-secondary font-bold text-sm uppercase tracking-wider rounded-md hover:bg-primary/90 transition-colors"
            >
              Rezervovať termín
            </a>
          </div>

          {/* Map */}
          <div className="rounded-xl overflow-hidden h-80 lg:h-full min-h-[320px] shadow-lg">
            <iframe
              src={gym.mapSrc}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Mapa – ${gym.name}`}
            />
          </div>
        </div>
      </div>

      <FooterSection />
    </div>
  );
}