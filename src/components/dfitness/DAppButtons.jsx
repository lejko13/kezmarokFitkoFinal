import React from 'react';

const PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.dfitnesskezmarok&hl=sk';
const APP_STORE = 'https://apps.apple.com/sk/app/d-fitness-ke%C5%BEmarok/id6532579595?l=sk';

// Official Apple App Store SVG icon
function AppleIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
    </svg>
  );
}

// Official Google Play icon
function PlayIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3.18 23.76a2.2 2.2 0 0 1-1.07-1.98V2.22A2.2 2.2 0 0 1 3.18.24l11.59 11.76-11.59 11.76zM20.5 13.4l-3.03 1.73-2.55-2.59 2.55-2.59L20.5 11.6a1.3 1.3 0 0 1 0 1.8zM5.16 1.19l10.53 10.69L13.1 14.5 5.16 1.19zm0 21.62L13.1 9.5l2.59 2.62L5.16 22.81z"/>
    </svg>
  );
}

/**
 * variant: "primary" (filled red) | "ghost" (bordered) | "badge" (official badges)
 * layout: "row" | "col"
 * size: "sm" | "md" | "lg"
 */
export default function DAppButtons({ variant = 'primary', layout = 'row', size = 'md' }) {
  if (variant === 'badge') {
    return (
      <div className={`flex flex-wrap gap-3 items-center ${layout === 'col' ? 'flex-col items-start' : ''}`}>
        <a href={PLAY_STORE} target="_blank" rel="noopener noreferrer" className="opacity-85 hover:opacity-100 transition-opacity hover:scale-105 transform duration-200">
          <img
            src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
            alt="Get it on Google Play"
            className={size === 'lg' ? 'h-16 w-auto' : size === 'sm' ? 'h-10 w-auto' : 'h-13 w-auto'}
            style={{ height: size === 'lg' ? '64px' : size === 'sm' ? '40px' : '52px' }}
          />
        </a>
        <a href={APP_STORE} target="_blank" rel="noopener noreferrer" className="opacity-85 hover:opacity-100 transition-opacity hover:scale-105 transform duration-200">
          <img
            src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
            alt="Download on the App Store"
            className={size === 'lg' ? 'h-16 w-auto' : size === 'sm' ? 'h-10 w-auto' : 'h-13 w-auto'}
            style={{ height: size === 'lg' ? '64px' : size === 'sm' ? '40px' : '52px' }}
          />
        </a>
      </div>
    );
  }

  const baseClass = size === 'lg'
    ? 'flex items-center gap-3 px-7 py-4 font-bold text-sm uppercase tracking-wider rounded-xl transition-all active:scale-95'
    : size === 'sm'
    ? 'flex items-center gap-2 px-4 py-2.5 font-bold text-xs uppercase tracking-wider rounded-lg transition-all active:scale-95'
    : 'flex items-center gap-2.5 px-5 py-3.5 font-bold text-sm uppercase tracking-wider rounded-xl transition-all active:scale-95';

  const playClass = variant === 'primary'
    ? `${baseClass} bg-primary text-white hover:bg-primary/80 hover:shadow-[0_0_30px_rgba(180,30,20,0.6)]`
    : `${baseClass} border border-white/25 bg-white/5 backdrop-blur-sm text-white hover:bg-white/10 hover:border-white/50`;

  const appleClass = variant === 'primary'
    ? `${baseClass} bg-white text-black hover:bg-white/90 hover:shadow-[0_0_25px_rgba(255,255,255,0.2)]`
    : `${baseClass} border border-white/25 bg-white/5 backdrop-blur-sm text-white hover:bg-white/10 hover:border-white/50`;

  return (
    <div className={`flex flex-wrap gap-3 ${layout === 'col' ? 'flex-col' : 'items-center'}`}>
      <a href={PLAY_STORE} target="_blank" rel="noopener noreferrer" className={playClass}>
        <PlayIcon />
        <div className="text-left">
          <p className="text-[9px] opacity-70 font-normal leading-none mb-0.5 normal-case tracking-normal">GET IT ON</p>
          <p className="leading-none">Google Play</p>
        </div>
      </a>
      <a href={APP_STORE} target="_blank" rel="noopener noreferrer" className={appleClass}>
        <AppleIcon />
        <div className="text-left">
          <p className="text-[9px] opacity-70 font-normal leading-none mb-0.5 normal-case tracking-normal">Download on the</p>
          <p className="leading-none">App Store</p>
        </div>
      </a>
    </div>
  );
}