import React from 'react';
import Navbar from '../components/Navbar';
import HowItWorks from '../components/HowItWorks';
import FooterSection from '../components/FooterSection';

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-accent">
      <Navbar />
      <div className="pt-20">
        <HowItWorks />
      </div>
      <FooterSection />
    </div>
  );
}