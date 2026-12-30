import room from './photos/hero-room.jpg';
import flat from './photos/hero-room-flat.webp';
import { HERO_PATHS, HERO_W, HERO_H } from './heroPaths';

// The logo band draws the same living room as the before/after slider:
// traced lines are drawn, filled flat, shaded in 3D, then become the real photo.
export function HeroAnim() {
  return (
    <div className="ha-wrap" role="img" aria-label="غرفة المعيشة تترسم من الخطوط إلى التصميم إلى الواقع">
      <div className="ha-stage">
        <img className="ha-flat-img" src={flat} alt="" aria-hidden="true" />
        <img className="ha-photo" src={room} alt="" aria-hidden="true" />
        <div className="ha-shade" aria-hidden="true" />
        <svg className="ha-svg" viewBox={`0 0 ${HERO_W} ${HERO_H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g className="ha-draw" fill="none" stroke="#1c1c1c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            {HERO_PATHS.map((d, i) => (
              <path key={i} className="ha-p" pathLength={1} d={d} style={{ ['--i' as string]: i } as React.CSSProperties} />
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}
