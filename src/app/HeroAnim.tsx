import concept from './photos/concept-living-modern.jpg';

// Lightweight SVG banner: the flat is drawn as a wireframe, fills in as a 2D plan,
// tilts into 3D, then turns into the real photo. Pure CSS, no libraries.
export function HeroAnim() {
  const paths = [
    'M240 150 h720',
    'M240 158 h720',
    'M330 100 h200 a10 10 0 0 1 10 10 v40 h-220 v-40 a10 10 0 0 1 10 -10 z',
    'M320 126 h230',
    'M332 150 v8 M528 150 v8',
    'M400 158 h120 v10 h-120 z',
    'M440 40 v26 M426 66 h28 l-6 15 h-16 z',
    'M700 60 h150 v80 h-150 z',
    'M775 60 v80 M700 100 h150',
    'M692 140 h166',
    'M880 128 h34 v22 h-34 z',
    'M897 128 v-18 M897 114 l-15 -10 M897 114 l15 -10',
  ];
  return (
    <div className="ha-wrap" role="img" aria-label="شقة تترسم من الخطوط إلى التصميم إلى الواقع">
      <div className="ha-stage">
        <svg className="ha-svg" viewBox="0 0 1200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g className="ha-flat">
            <rect x="240" y="150" width="720" height="30" fill="#E4D9C8" />
            <rect x="330" y="100" width="220" height="50" rx="10" fill="#C9B8A4" />
            <rect x="320" y="126" width="230" height="24" rx="8" fill="#D6C6B2" />
            <rect x="400" y="158" width="120" height="10" rx="4" fill="#B8A48C" />
            <ellipse cx="430" cy="176" rx="150" ry="9" fill="#E7DAC6" />
            <rect x="700" y="60" width="150" height="80" rx="3" fill="#CFE3EA" />
            <path d="M426 66 h28 l-6 15 h-16 z" fill="#F0E2C8" />
            <rect x="880" y="128" width="34" height="22" rx="4" fill="#CBB9A4" />
          </g>
          <g className="ha-draw" fill="none" stroke="#111" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            {paths.map((d, i) => (
              <path key={i} className="ha-p" d={d} style={{ ['--i' as string]: i } as React.CSSProperties} />
            ))}
            <ellipse className="ha-p" cx="430" cy="176" rx="150" ry="9" style={{ ['--i' as string]: 12 } as React.CSSProperties} />
          </g>
        </svg>
        <img className="ha-photo" src={concept} alt="" aria-hidden="true" />
      </div>
    </div>
  );
}
