import React from 'react'

export default function HeroArtwork({ planetSlot = null }) {
  return (
    <div className="hero-artwork" aria-hidden="true">
      <svg className="hero-artwork__scene" viewBox="0 0 1000 700" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="hero-planet-fill" cx="30%" cy="24%" r="80%">
            <stop offset="0%" stopColor="#2859A8" />
            <stop offset="48%" stopColor="#111A48" />
            <stop offset="100%" stopColor="#080B22" />
          </radialGradient>
          <radialGradient id="hero-floor-reflection">
            <stop offset="0%" stopColor="#258BFF" stopOpacity=".34" />
            <stop offset="55%" stopColor="#6552FF" stopOpacity=".12" />
            <stop offset="100%" stopColor="#258BFF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g className="hero-stars">
          <circle cx="118" cy="112" r="3" fill="#258BFF" />
          <circle cx="225" cy="72" r="2" fill="#F2FAFF" />
          <circle cx="345" cy="132" r="2.5" fill="#28D7FF" />
          <circle cx="742" cy="92" r="3" fill="#8B5CF6" />
          <circle cx="860" cy="148" r="2" fill="#F2FAFF" />
          <circle cx="915" cy="70" r="2.5" fill="#28D7FF" />
          <circle cx="80" cy="260" r="2" fill="#28D7FF" />
          <circle cx="915" cy="270" r="3" fill="#258BFF" />
        </g>

        <g className="hero-rings">
          <ellipse cx="520" cy="300" rx="238" ry="238" stroke="#258BFF" strokeWidth="4" />
          <ellipse cx="520" cy="300" rx="274" ry="274" stroke="#8B5CF6" strokeOpacity=".38" strokeWidth="2" />
        </g>

        <g className="hero-sun">
          <defs>
            <clipPath id="hero-sun-cut">
              <circle cx="520" cy="300" r="170" />
            </clipPath>
          </defs>
          <circle cx="520" cy="300" r="170" fill="url(#hero-planet-fill)" stroke="#28D7FF" strokeOpacity=".75" strokeWidth="2" />
          <g clipPath="url(#hero-sun-cut)" stroke="#28D7FF" strokeOpacity=".52" strokeWidth="2">
            <path d="M365 225C445 255 595 255 675 225" />
            <path d="M352 268C445 286 595 286 688 268" />
            <path d="M350 300C445 315 595 315 690 300" />
            <path d="M352 332C445 314 595 314 688 332" />
            <path d="M365 375C445 345 595 345 675 375" />
            <path d="M520 130C450 220 450 380 520 470" />
            <path d="M520 130C590 220 590 380 520 470" />
            <path d="M455 145C390 235 390 365 455 455" />
            <path d="M585 145C650 235 650 365 585 455" />
          </g>
        </g>

        {!planetSlot && (
          <g className="hero-fallback-icons" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <g transform="translate(460 246)" stroke="#28D7FF" strokeWidth="5">
              <rect x="-18" y="-15" width="36" height="31" rx="8" fill="#0A1030" />
              <path d="M0-15v-9m-6 28h12" stroke="#8B5CF6" />
              <circle cx="-7" cy="-2" r="2" fill="#D946EF" stroke="none" />
              <circle cx="7" cy="-2" r="2" fill="#D946EF" stroke="none" />
            </g>
            <g transform="translate(520 250)" stroke="#8B5CF6" strokeWidth="5">
              <path d="M-25-10q-8 0-10 15l-4 17q-1 7 6 6l12-12h24l12 12q7 1 6-6l-4-17q-3-15-10-15z" fill="#0A1030" />
              <path d="M-20 1h12m-6-6v12" stroke="#28D7FF" />
              <circle cx="18" cy="-1" r="3" fill="#258BFF" stroke="none" />
              <circle cx="26" cy="7" r="3" fill="#28D7FF" stroke="none" />
            </g>
            <g transform="translate(580 275)" strokeWidth="6">
              <path d="m-20-18-14 18 14 18" stroke="#28D7FF" />
              <path d="m20-18 14 18-14 18M8-22-8 22" stroke="#8B5CF6" />
            </g>
            <g transform="translate(460 320)" stroke="#F2FAFF" strokeWidth="5">
              <path d="M-22-18h44l-4 28q-18 18-36 0z" fill="#258BFF" />
              <path d="M-22-12h-12q0 18 20 20m48-20h12q0 18-20 20M0 12v15m-14 0h28" stroke="#28D7FF" />
            </g>
            <g transform="translate(520 330) rotate(-35)" stroke="#F2FAFF" strokeWidth="5">
              <rect x="-12" y="-29" width="24" height="52" rx="12" fill="#8B5CF6" />
              <circle cy="-10" r="6" fill="#28D7FF" stroke="none" />
              <path d="m-12 8-12 17 12-4m12-13 12 17-12-4M-5 24 0 34l5-10" stroke="#258BFF" />
            </g>
            <g transform="translate(580 330)" stroke="#F2FAFF" strokeWidth="5">
              <rect x="-11" y="-28" width="22" height="44" rx="11" fill="#8B5CF6" />
              <path d="M-23 3a23 23 0 0 0 46 0M0 26v12m-13 0h26" stroke="#28D7FF" />
            </g>
            <g transform="translate(520 384)" stroke="#D946EF" strokeWidth="5">
              <path d="M9-26v38q-8-8-17-2-12 8-5 17 9 10 22-1V-9l20 7v-14z" />
              <circle cx="-7" cy="25" r="6" fill="#28D7FF" stroke="none" />
            </g>
          </g>
        )}

        <g className="hero-sparks" fill="#28D7FF">
          <path d="M394 118l6 14 14 6-14 6-6 14-6-14-14-6 14-6z" />
          <path d="M670 154l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" />
          <path d="M720 410l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" />
        </g>

        <ellipse cx="520" cy="480" rx="230" ry="24" fill="url(#hero-floor-reflection)" />
        <g className="hero-grid" stroke="#258BFF" strokeWidth="2" strokeOpacity=".72">
          <path d="M500 700L500 470M400 700L470 470M300 700L440 470M200 700L410 470M100 700L380 470M600 700L530 470M700 700L560 470M800 700L590 470M900 700L620 470" />
          <path d="M60 650H940M98 610H902M150 570H850M220 530H780M300 500H700" />
        </g>

        <g className="hero-skyline" fill="#0A1030" stroke="#6552FF" strokeWidth="3">
          <path d="M0 470H70V390H112V430H160V342H202V450H248V378H292V470H350V410H390V470H650V420H704V348H744V430H792V300H826V470H886V386H930V470H1000V700H0Z" />
          <path d="M792 300V250M826 300V270M160 342V302M112 390V362" stroke="#28D7FF" />
        </g>

        <g className="hero-code" fill="#0A1030" stroke="#28D7FF" strokeWidth="8" strokeLinejoin="round">
          <path d="M170 190l-70 70 70 70" />
          <path d="M112 260h76" />
        </g>

        <g className="hero-controller" fill="#0A1030" stroke="#8B5CF6" strokeWidth="8" strokeLinejoin="round">
          <path d="M790 420c-28 0-48 18-56 54l-14 64c-5 24 26 36 38 14l24-44h76l24 44c12 22 43 10 38-14l-14-64c-8-36-28-54-56-54z" />
          <circle cx="790" cy="482" r="9" fill="#D946EF" stroke="none" />
          <circle cx="860" cy="472" r="8" fill="#258BFF" stroke="none" />
          <circle cx="884" cy="496" r="8" fill="#28D7FF" stroke="none" />
        </g>
      </svg>
      {planetSlot}
    </div>
  )
}
