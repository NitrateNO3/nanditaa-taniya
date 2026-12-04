import { rooms, formats } from '../content/home.js'
import { TextLink } from './ui.jsx'

export default function Rooms() {
  return (
    <section className="section rooms tone-bone" id="rooms" aria-label="Who invites Nandita">
      <div className="wrap">
        <div className="rooms-head reveal">
          <p className="label">Who invites me</p>
          <h2 className="title-1">Rooms where an honest story <em>helps.</em></h2>
        </div>

        <div className="rooms-pair">
          {rooms.map((r) => (
            <article className="room reveal" key={r.title}>
              <p className="label room-tag">{r.tag}</p>
              <h3>{r.title}</h3>
              <p>{r.body}</p>
              <ul className="room-who">
                {r.who.map((w) => <li key={w}>{w}</li>)}
              </ul>
              <TextLink href="#invite">{r.cta}</TextLink>
            </article>
          ))}
        </div>

        <div className="formats reveal">
          <p className="label">{formats.tag}</p>
          <h3>{formats.title}</h3>
          <p>{formats.body}</p>
        </div>
      </div>
    </section>
  )
}
