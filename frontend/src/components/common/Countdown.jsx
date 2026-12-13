import React, { useState, useEffect } from 'react'
import { symposiumInfo } from '../../data/events'

const EVENT_DATE = symposiumInfo.eventDate?.iso ? new Date(symposiumInfo.eventDate.iso) : null
const EVENT_DATE_VALID = EVENT_DATE && !Number.isNaN(EVENT_DATE.getTime())

function getTimeLeft() {
  if (!EVENT_DATE_VALID) return { days: 0, hours: 0, minutes: 0, seconds: 0, over: true, invalid: true }
  const now  = new Date()
  const diff = EVENT_DATE - now

  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, over: true }

  const days    = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((diff % (1000 * 60)) / 1000)
  return { days, hours, minutes, seconds, over: false }
}

export default function Countdown({ className = '' }) {
  const [time, setTime] = useState(getTimeLeft)

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  const units = [
    { label: 'Days',    value: time.days    },
    { label: 'Hours',   value: time.hours   },
    { label: 'Minutes', value: time.minutes },
    { label: 'Seconds', value: time.seconds },
  ]

  if (time.invalid) return null

  if (time.over) {
    return (
      <div className={`${className} text-center`}>
        <p className="font-body text-lg text-cyan tracking-wide">The event is happening today!</p>
      </div>
    )
  }

  return (
    <div className={`${className} flex items-center gap-3 sm:gap-6`}>
      {units.map(({ label, value }, i) => (
        <React.Fragment key={label}>
          <div className="flex flex-col items-center">
            <span className="font-display countdown-number font-medium text-3xl sm:text-5xl tabular-nums leading-[1.05] text-white">
              {String(value).padStart(2, '0')}
            </span>
            <span className="font-body text-2xs sm:text-xs tracking-widest uppercase text-ice/40 mt-1">
              {label}
            </span>
          </div>
          {i < 3 && (
            <span className="font-display font-medium text-2xl sm:text-4xl text-electric-blue/50 select-none pb-3">:</span>
          )}
        </React.Fragment>
      ))}
    </div>
  )
}
