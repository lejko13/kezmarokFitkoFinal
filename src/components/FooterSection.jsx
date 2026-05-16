import React from 'react';

export default function FooterSection() {
  return (
    <footer className="bg-foreground text-white/60 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6 text-sm">
            <a href="#" className="hover:text-white transition-colors font-medium">Prevádzkový poriadok</a>
            <a href="#" className="hover:text-white transition-colors font-medium">GDPR</a>
            <a href="#" className="hover:text-white transition-colors font-medium">Platba online</a>
          </div>
          <p className="text-sm italic">
            Cvič Sám, súkromná posilňovňa v Prešove
          </p>
        </div>
      </div>
    </footer>
  );
}