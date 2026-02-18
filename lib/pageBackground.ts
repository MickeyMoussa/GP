import type { CSSProperties } from "react";

const patternSvg = encodeURIComponent(`
  <svg width='72' height='72' viewBox='0 0 72 72' xmlns='http://www.w3.org/2000/svg'>
    <defs>
      <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0%' stop-color='rgba(236,1,68,0.35)'/>
        <stop offset='100%' stop-color='rgba(203,1,182,0.2)'/>
      </linearGradient>
    </defs>
    <g fill='none' stroke='url(#g)' stroke-width='1' opacity='0.35'>
      <path d='M4 16h28M4 56h24M40 16h28M44 56h24'/>
      <path d='M16 4v28M56 4v24M16 40v28M56 44v24'/>
    </g>
    <g fill='rgba(255,255,255,0.25)'>
      <circle cx='12' cy='12' r='1.4'/>
      <circle cx='60' cy='60' r='1.4'/>
      <circle cx='60' cy='12' r='1.1'/>
      <circle cx='12' cy='60' r='1.1'/>
    </g>
    <g opacity='0.15' fill='rgba(236,1,68,0.7)'>
      <rect x='12' y='28' width='48' height='2' rx='1'/>
      <rect x='12' y='42' width='56' height='2' rx='1'/>
    </g>
  </svg>
`);

export const pageBackgroundStyle: CSSProperties = {
  backgroundColor: "#0b060a",
  backgroundImage: `
      url("data:image/svg+xml,${patternSvg}"),
      radial-gradient(circle at 12% 18%, rgba(236,1,68,0.18), transparent 35%),
      radial-gradient(circle at 82% 12%, rgba(203,1,182,0.16), transparent 35%),
      radial-gradient(circle at 20% 80%, rgba(255,36,145,0.14), transparent 32%),
      radial-gradient(circle at 85% 75%, rgba(236,1,68,0.12), transparent 30%),
      linear-gradient(140deg, rgba(10,6,10,0.96), rgba(18,9,16,0.98))
    `,
  backgroundSize: "72px 72px, 100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%",
  backgroundRepeat: "repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat",
  backgroundBlendMode: "soft-light, screen, screen, screen, screen, normal",
};
