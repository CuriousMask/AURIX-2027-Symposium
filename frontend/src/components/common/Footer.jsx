import React from 'react'
import { Link } from 'react-router-dom'
import AurixLogo from './AurixLogo'
import { ArrowUpRight } from 'lucide-react'
import { symposiumInfo, venueInfo } from '../../data/events'

const footerLinks = {
  Explore: [
    { label: 'Home',          path: '/' },
    { label: 'About AURIX',   path: '/about' },
    { label: 'Schedule',      path: '/schedule' },
    { label: 'Gallery',       path: '/gallery' },
    { label: 'Contact',       path: '/contact' },
  ],
  Universes: [
    { label: 'Technical Universe',      path: '/technical' },
    { label: 'Non-Technical Universe',  path: '/non-technical' },
  ],
  Participate: [
    { label: 'Register — Technical',       path: '/register/technical' },
    { label: 'Register — Non-Technical',   path: '/register/non-technical' },
    { label: 'Login',                       path: '/login' },
    { label: 'My Registrations',            path: '/my-registrations' },
  ],
}

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-dark-800">
      {/* Top glow line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-violet/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <AurixLogo size="md" variant="full" />
            <p className="mt-4 text-ice/40 text-sm font-body leading-relaxed max-w-xs">
              {symposiumInfo.tagline} <br />
              Ignite. Innovate. Inspire.
            </p>
            <p className="mt-5 text-ice/30 text-xs font-body leading-relaxed max-w-xs">
              {symposiumInfo.college}<br />
              {symposiumInfo.department}
            </p>
            <p className="mt-3 text-electric-blue/60 text-xs font-display tracking-wider uppercase">
              {symposiumInfo.eventDate.label}
            </p>
          </div>

          {/* Nav columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-xs font-display font-semibold tracking-widest uppercase text-ice/30 mb-4">
                {heading}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links.map(({ label, path }) => (
                  <li key={path}>
                    <Link
                      to={path}
                      className="group flex items-center gap-1.5 text-sm font-body text-ice/50
                                 hover:text-ice transition-colors duration-200"
                    >
                      {label}
                      <ArrowUpRight
                        size={10}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/[0.05] flex flex-col sm:flex-row
                        items-center justify-between gap-4">
          <p className="text-xs font-body text-ice/25">
            © {symposiumInfo.year} {symposiumInfo.brand} — {symposiumInfo.college}. All rights reserved.
          </p>
          <p className="text-xs font-body text-ice/20">
            Designed & Developed by {symposiumInfo.department}
          </p>
        </div>
        <p className="mt-5 text-center text-2xs font-body tracking-widest uppercase text-ice/20">
          {venueInfo.socialLinks.length > 0 ? venueInfo.socialLinks.join(' · ') : 'Social media links — to be announced'}
        </p>
      </div>
    </footer>
  )
}
