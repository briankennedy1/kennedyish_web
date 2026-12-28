export function House() {
  return (
    <svg aria-hidden="true" className="house" width="36" height="34" viewBox="0 0 36 34" fill="currentColor">
      <path d="M1 15 18 1l7 6V4h5v7l5 4-3 4L18 7 4 19z" />
      <path d="m6 19 12-10 12 10v13h-9v-8h-6v8H6z" />
    </svg>
  );
}

export function Pencil() {
  return (
    <svg aria-hidden="true" className="pencil" width="55" height="340" viewBox="0 0 55 340" fill="#ffca41">
      <g stroke="#241b13" strokeWidth="4" strokeLinejoin="round">
        <path d="M7 283V11Q7 4 14 4h27q7 0 7 7v272l-21 52z" fill="#ed906e" />
        <path d="M7 283V34h41v249l-21 52z" />
        <path d="M20 42v239h14V42" fill="#ffe07f"/>
        <path d="m7 283 8-6 7 6 6-6 7 6 6-6 7 6-21 52z" fill="#ffdea9"/>
        <path d="m20 317 14-1-7 19z" fill="#171512"/>
        <rect x="5" y="26" width="45" height="23" rx="3" fill="#90aeaa" />
        <path d="M6 34h43M6 41h43" strokeWidth="2"/>
      </g>
    </svg>
  );
}

export function Stamp() {
  return (
    <svg aria-hidden="true" className="stamp" viewBox="0 0 144 144">
      <path id="ring" fill="none" d="M72 72m-50 0a50 50 0 1 1 100 0a50 50 0 1 1-100 0"/>
      <circle cx="72" cy="72" r="69" fill="#ffdb51" stroke="currentColor" strokeWidth="4"/>
      <text fontSize="14" fill="currentColor" fontWeight="900" letterSpacing="1.45">
        <textPath href="#ring" textLength="313">NORTHERN CALIFORNIA ✳ KENNEDYISH ✳ </textPath>
      </text>
      <g stroke="currentColor" strokeLinecap="round" fill="none" strokeWidth="5">
        <circle cx="72" cy="72" r="39" strokeWidth="3" />
        <path d="M57 74V60m30 14V60M55 84q17 19 34 0" />
      </g>
    </svg>
  );
}

// Layered ridges and uneven stands of pines along the Sierra masthead.
export function MountainRange() {
  return (
    <svg className="range" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 1600 324">
      <defs>
        <path id="pine" d="M0 0l-5 19 3-1-7 13 5-2-8 13 7-2-10 16 10-4-13 16 10-3-13 17 18-5-1 15h8L3 77l18 5L8 65l10 3L5 52l10 4L5 40l7 2-8-13 5 2-7-13 3 1z"/>
        <g id="stand">
          {Array.from({ length: 60 }, (_, n) => {
            const height = 0.24 + 0.32 * (1 + Math.sin(n * 64)) + 0.22 * Math.cos(n / 5);
            return <use key={n} href="#pine" transform={`translate(${n*10} ${155 - height * 82}) scale(${height * 0.82} ${height})`} />;
          })}
        </g>
      </defs>
      <circle cx="1305" cy="116" r="65" fill="#ef9d62" />
      <path fill="#bcc8b9" d="m0 97 86 22 36-21 112 80 66-31 56 42 44 4 72 63 186 36 344-14 112-74 52-12 87-51 55 29 32-16 46 12 111-75 103 45v188H0z"/>
      <path fill="#78958a" d="M0 32 21 50l39 6 53 48 19-6 31 23 102 41 45 35 79 20 67 42 153 37 177 22 246-36 128-52 117-40 42 4 93-63 59 8 68-63 61-26v274H0z"/>
      <path fill="#477469" d="m0 110 111 29 129 62 89 20 129 67 140 36h412l254-95 124-15 109-104 103-22v236H0z"/>
      <g fill="#194b40">
        <use href="#stand" transform="translate(-36 -12) skewY(18)"/>
        <use href="#stand" transform="translate(1636 -23) scale(-1 1) skewY(19)"/>
        <path d="m0 133 589 191H0zm1600 0-560 191h560z"/>
      </g>
    </svg>
  );
}
