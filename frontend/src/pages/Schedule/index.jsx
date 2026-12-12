import React, { useEffect } from 'react'
import { Calendar, Clock } from 'lucide-react'
import SectionReveal from '../../components/animations/SectionReveal'
import { schedule } from '../../data/events'
import { useDimension } from '../../context/DimensionContext'

export default function SchedulePage() {
  const { setDimension } = useDimension()
  useEffect(() => { setDimension('neutral') }, [setDimension])

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionReveal>
          <div className="label-chip mb-6 mx-auto w-fit">
            <Calendar size={12} /> Event Schedule
          </div>
        </SectionReveal>
        <SectionReveal variant="up" delay={0.1}>
          <h1 className="section-heading text-center mb-4">
            30 January <span className="text-gradient-blue">2027</span>
          </h1>
          <p className="text-center text-ice/40 font-body mb-14">
            Detailed timings will be announced closer to the event.
          </p>
        </SectionReveal>

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-electric-blue/40 to-transparent" />
          <div className="flex flex-col gap-8">
            {schedule.map((item, i) => (
              <SectionReveal key={item.id} variant="left" delay={i * 0.1}>
                <div className="flex gap-8 items-start">
                  <div className="relative flex-shrink-0 w-12 h-12 rounded-sm
                                  flex items-center justify-center bg-dark-500 border border-electric-blue/20 z-10">
                    <Clock size={16} className="text-electric-blue/60" />
                  </div>
                  <div className="card-glass rounded-sm p-6 flex-1">
                    <p className="text-xs font-body tracking-widest uppercase text-electric-blue/60 mb-1">{item.time}</p>
                    <h3 className="font-display font-semibold text-ice text-lg mb-1">{item.title}</h3>
                    <p className="text-ice/40 text-sm font-body">{item.description}</p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>

        <SectionReveal variant="up" delay={0.4}>
          <p className="text-center mt-12 text-ice/25 text-xs font-body">
            Schedule subject to change. All registered participants will be informed of any updates.
          </p>
        </SectionReveal>
      </div>
    </div>
  )
}
