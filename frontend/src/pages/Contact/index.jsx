import React, { useEffect } from 'react'
import { MapPin, Phone, Mail } from 'lucide-react'
import SectionReveal from '../../components/animations/SectionReveal'
import { venueInfo } from '../../data/events'
import { useDimension } from '../../context/DimensionContext'

export default function ContactPage() {
  const { setDimension } = useDimension()
  useEffect(() => { setDimension('neutral') }, [setDimension])

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionReveal>
          <div className="label-chip mb-6 mx-auto w-fit">
            <MapPin size={12} /> Venue &amp; Contact
          </div>
        </SectionReveal>
        <SectionReveal variant="up" delay={0.1}>
          <h1 className="section-heading text-center mb-14">
            Find <span className="text-gradient-blue">Us</span>
          </h1>
        </SectionReveal>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <SectionReveal variant="left" delay={0.1}>
            <div className="card-glass p-8 rounded-sm h-full">
              <h2 className="font-display font-bold text-xl text-ice mb-6">Venue Information</h2>
              <div className="flex flex-col gap-4">
                <div>
                  <p className="text-xs font-body tracking-widest uppercase text-electric-blue/60 mb-1">College</p>
                  <p className="font-display font-semibold text-ice">{venueInfo.college}</p>
                </div>
                <div>
                  <p className="text-xs font-body tracking-widest uppercase text-electric-blue/60 mb-1">Department</p>
                  <p className="text-ice/70 font-body">{venueInfo.department}</p>
                </div>
                <div>
                  <p className="text-xs font-body tracking-widest uppercase text-electric-blue/60 mb-1">Venue Hall</p>
                  <p className="text-ice/50 font-body">{venueInfo.venue === 'TBD' ? 'To Be Announced' : venueInfo.venue}</p>
                </div>
                <div>
                  <p className="text-xs font-body tracking-widest uppercase text-electric-blue/60 mb-1">Address</p>
                  <p className="text-ice/50 font-body">{venueInfo.address === 'TBD' ? 'To Be Announced' : venueInfo.address}</p>
                </div>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal variant="right" delay={0.1}>
            <div className="card-glass p-8 rounded-sm h-full">
              <h2 className="font-display font-bold text-xl text-ice mb-6">Contact Details</h2>
              <div className="flex flex-col gap-6">
                {venueInfo.contacts.map((c) => (
                  <div key={c.role} className="border-b border-white/5 pb-4 last:border-0 last:pb-0">
                    <p className="text-xs font-body tracking-widest uppercase text-electric-blue/60 mb-1">{c.role}</p>
                    <p className="font-display font-semibold text-ice mb-1">
                      {c.name === 'TBD' ? 'To Be Announced' : c.name}
                    </p>
                    <div className="flex flex-col gap-1">
                      <p className="flex items-center gap-2 text-ice/40 text-sm font-body">
                        <Phone size={12} /> {c.phone === 'TBD' ? 'To Be Announced' : c.phone}
                      </p>
                      <p className="flex items-center gap-2 text-ice/40 text-sm font-body">
                        <Mail size={12} /> {c.email === 'TBD' ? 'To Be Announced' : c.email}
                      </p>
                    </div>
                  </div>
                ))}
                <div className="border-t border-white/5 pt-4">
                  <p className="text-xs font-body tracking-widest uppercase text-electric-blue/60 mb-2">Social Media</p>
                  <p className="text-ice/35 text-sm font-body">
                    {venueInfo.socialLinks.length > 0 ? venueInfo.socialLinks.join(' · ') : 'Official social links — to be announced'}
                  </p>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>

        {venueInfo.mapUrl && (
          <SectionReveal variant="up" delay={0.3}>
            <div className="mt-10 max-w-5xl mx-auto rounded-sm overflow-hidden border border-white/10 aspect-video">
              <iframe
                src={venueInfo.mapUrl}
                title="Venue Map"
                className="w-full h-full"
                loading="lazy"
                allowFullScreen
              />
            </div>
          </SectionReveal>
        )}

        <SectionReveal variant="up" delay={0.4}>
          <p className="text-center mt-10 text-ice/25 text-xs font-body">
            Contact information will be updated as the event date approaches.
          </p>
        </SectionReveal>
      </div>
    </div>
  )
}
