import React from 'react';
import DNavbar from '../components/dfitness/DNavbar';
import DHero from '../components/dfitness/DHero';
import DStatsBar from '../components/dfitness/DStatsBar';
import DHowItWorks from '../components/dfitness/DHowItWorks';
import DFeatures from '../components/dfitness/DFeatures';
import DVideoReel from '../components/dfitness/DVideoReel';
import DGalleryPreview from '../components/dfitness/DGalleryPreview';
import DTestimonials from '../components/dfitness/DTestimonials';
import DMultiSport from '../components/dfitness/DMultiSport';
import DFooter from '../components/dfitness/DFooter';
import DFloatingAppButton from '../components/dfitness/DFloatingAppButton';

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <DNavbar />
      <DHero />
      <DStatsBar />
      <DHowItWorks />
      <DFeatures />
      <DVideoReel />
      <DGalleryPreview />
      <DTestimonials />
      <DMultiSport />
      <DFooter />
      <DFloatingAppButton />
    </div>
  );
}