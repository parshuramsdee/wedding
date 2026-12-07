'use client'

import { useState } from 'react'
import { Seal } from './Seal'

/**
 * The arrival: the company emblem appears and two palace doors part. Plays once per browser
 * session (the inline script in the layout sets html.arrived on later visits), lasts
 * under 2.5 seconds, can be skipped and is never shown with reduced motion.
 */
export function Arrival() {
  const [skipped, setSkipped] = useState(false)
  if (skipped) return null
  return (
    <div className="arrival" aria-hidden="true">
      <div className="door l" />
      <div className="door r" />
      <Seal className="arrival-seal" />
      <button type="button" tabIndex={-1} onClick={() => setSkipped(true)}>Skip</button>
    </div>
  )
}
