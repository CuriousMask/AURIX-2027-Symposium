import React from 'react'

export default function HeroArtwork({ planetSlot = null }) {
  return (
    <div className="hero-artwork" aria-hidden="true">
      <svg className="hero-artwork__scene" viewBox="0 0 1000 700" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g className="hero-stars">
          <circle cx="118" cy="112" r="3" fill="#FFD60A" />
          <circle cx="225" cy="72" r="2" fill="#FFF7FB" />
          <circle cx="345" cy="132" r="2.5" fill="#00E5CC" />
          <circle cx="742" cy="92" r="3" fill="#FFD60A" />
          <circle cx="860" cy="148" r="2" fill="#FFF7FB" />
          <circle cx="915" cy="70" r="2.5" fill="#00E5CC" />
          <circle cx="80" cy="260" r="2" fill="#00E5CC" />
          <circle cx="915" cy="270" r="3" fill="#FFD60A" />
        </g>

        <g className="hero-rings">
          <ellipse cx="520" cy="300" rx="238" ry="238" stroke="#00E5CC" strokeWidth="4" />
          <ellipse cx="520" cy="300" rx="274" ry="274" stroke="#00E5CC" strokeOpacity=".25" strokeWidth="2" />
        </g>

        <g className="hero-sun">
          <defs>
            <clipPath id="hero-sun-cut">
              <circle cx="520" cy="300" r="170" />
            </clipPath>
          </defs>
          <circle cx="520" cy="300" r="170" fill="#FF2E88" />
          <g clipPath="url(#hero-sun-cut)" stroke="#0E0720" strokeWidth="12">
            <path d="M350 230H690" /><path d="M350 264H690" />
            <path d="M350 298H690" /><path d="M350 332H690" />
            <path d="M350 366H690" /><path d="M350 400H690" />
          </g>
        </g>

        <g className="hero-sparks" fill="#FFD60A">
          <path d="M394 118l6 14 14 6-14 6-6 14-6-14-14-6 14-6z" />
          <path d="M670 154l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" />
          <path d="M720 410l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" />
        </g>

        <g className="hero-grid" stroke="#00E5CC" strokeWidth="2" strokeOpacity=".72">
          <path d="M500 700L500 470M400 700L470 470M300 700L440 470M200 700L410 470M100 700L380 470M600 700L530 470M700 700L560 470M800 700L590 470M900 700L620 470" />
          <path d="M60 650H940M98 610H902M150 570H850M220 530H780M300 500H700" />
        </g>

        <g className="hero-skyline" fill="#1A1030" stroke="#FF2E88" strokeWidth="3">
          <path d="M0 470H70V390H112V430H160V342H202V450H248V378H292V470H350V410H390V470H650V420H704V348H744V430H792V300H826V470H886V386H930V470H1000V700H0Z" />
          <path d="M792 300V250M826 300V270M160 342V302M112 390V362" stroke="#FFD60A" />
        </g>

        <g className="hero-code" fill="#0E0720" stroke="#00E5CC" strokeWidth="8" strokeLinejoin="round">
          <path d="M170 190l-70 70 70 70" />
          <path d="M112 260h76" />
        </g>

        <g className="hero-controller" fill="#0E0720" stroke="#FF2E88" strokeWidth="8" strokeLinejoin="round">
          <path d="M790 420c-28 0-48 18-56 54l-14 64c-5 24 26 36 38 14l24-44h76l24 44c12 22 43 10 38-14l-14-64c-8-36-28-54-56-54z" />
          <circle cx="790" cy="482" r="9" fill="#FF2E88" stroke="none" />
          <circle cx="860" cy="472" r="8" fill="#FFD60A" stroke="none" />
          <circle cx="884" cy="496" r="8" fill="#00E5CC" stroke="none" />
        </g>
      </svg>
      {planetSlot}
    </div>
  )
}
