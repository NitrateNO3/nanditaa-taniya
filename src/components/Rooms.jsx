import { useRef } from 'react'
import { rooms, formats } from '../content/home.js'
import useTilt from '../hooks/useTilt.js'
import { Arrow, Split } from './ui.jsx'

export default function Rooms() {
  const root = useRef(null)
  useTilt(root, { selector: '.room', max: 5 })

  return (
    <section className="section rooms" id="rooms" ref={root} aria-label="Who invites Nandita">
      <div className="wrap">
        <div className="story-top" data-reveal>
          <p className="label">Who invites me</p>
          <span className="story-rule" aria-hidden="true" />
          <span className="story-count" aria-hidden="true">Speaking</span>
        </div>

        <div className="rooms-head">
          <Split className="mega rooms-title" text="Rooms where an honest story _helps._" />
          <div className="formats" data-reveal>
            <p className="label">{formats.tag}</p>
            <h3>{formats.title}</h3>
            <p>{formats.body}</p>
          </div>
        </div>

        <div className="rooms-pair">
          {rooms.map((r, i) => (
            <a className="room" href="#invite" key={r.title} data-reveal>
              <span className="room-light" aria-hidden="true" />
              <span className="room-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <p className="label">{r.tag}</p>
              <h3>{r.title}</h3>
              <p className="room-body">{r.body}</p>
              <div className="room-foot">
                <ul className="chips">
                  {r.who.map((w) => <li key={w}>{w}</li>)}
                </ul>
                <span className="room-cta">{r.cta} <Arrow /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
