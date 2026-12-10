/* ============================================================
   bike.js — a vector Ninja H2R, side profile, drawn from scratch.
   Two wheels, one trellis, one supercharger. No external assets.
   ============================================================ */

const spokes = (n = 5) =>
  Array.from({ length: n }, (_, i) => i * (360 / n))
    .map((a) => `<path d="M-7.5-26 L-3.5-66 L3.5-66 L7.5-26 Z" transform="rotate(${a})" fill="url(#SPOKE)"/>`)
    .join("");

const bolts = (r, n, size = 2.2) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return `<circle cx="${(Math.cos(a) * r).toFixed(1)}" cy="${(Math.sin(a) * r).toFixed(1)}" r="${size}"/>`;
  }).join("");

function wheel({ cx, cy, id, front = false }) {
  return `
  <g transform="translate(${cx} ${cy})">
    <circle r="104" fill="url(#${id}-tyre)"/>
    <circle r="104" fill="none" stroke="#2b312d" stroke-width="1"/>
    <circle r="96" fill="none" stroke="#0a0c0b" stroke-width="1"/>
    <circle r="108" fill="none" stroke="#333a35" stroke-width="1" stroke-dasharray="2 6" opacity=".8"/>
    <circle r="92" fill="none" stroke="#242a26" stroke-width="1"/>

    <circle r="72" fill="none" stroke="url(#${id}-rim)" stroke-width="7"/>
    <circle r="64" fill="none" stroke="#39423c" stroke-width="1" opacity=".8"/>
    <g opacity=".95">${spokes(5).replaceAll("SPOKE", `${id}-spoke`)}</g>
    <circle r="26" fill="#151a17" stroke="#3b443e" stroke-width="1.5"/>
    <circle r="18" fill="none" stroke="#2a322d" stroke-width="1"/>
    <g fill="#48524b">${bolts(21, 6, 1.9)}</g>
    <circle r="6" fill="#8f9a91"/>

    <circle r="54" fill="none" stroke="#59645c" stroke-width="2.5"/>
    <circle r="46" fill="none" stroke="#39423b" stroke-width="7" stroke-dasharray="1.4 6.4" opacity=".9"/>
    <circle r="36" fill="none" stroke="#4c564f" stroke-width="1"/>
    <g fill="#6d786f">${bolts(30, 8, 1.5)}</g>
    ${
      front
        ? `<circle r="60" fill="none" stroke="#3c453f" stroke-width="1" opacity=".55"/>
           <circle r="41" fill="none" stroke="#3c453f" stroke-width="1" opacity=".55"/>`
        : `<circle r="34" fill="none" stroke="#2f3732" stroke-width="6" stroke-dasharray="2 3"/>`
    }
  </g>`;
}

const caliper = (x, y, rot) => `
  <g transform="translate(${x} ${y}) rotate(${rot})">
    <rect x="-17" y="-27" width="34" height="54" rx="7" fill="url(#CALIPER)" stroke="#0a0c0b" stroke-width="1"/>
    <rect x="-11" y="-19" width="22" height="38" rx="4" fill="none" stroke="#a8b3a9" stroke-width="1" opacity=".55"/>
    <text x="0" y="-4" text-anchor="middle" fill="#d7e0d5" font-family="JetBrains Mono, monospace" font-size="6" letter-spacing="1" opacity=".85">BREMBO</text>
    <rect x="-9" y="4" width="18" height="10" rx="2" fill="#141815" opacity=".6"/>
  </g>`;

export function bikeSVG({ id = "bike", accent = "#c9ff3f", compact = false } = {}) {
  const A = accent;
  return `
<svg viewBox="0 0 1200 620" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kawasaki Ninja H2R, side profile" preserveAspectRatio="xMidYMid meet">
  <defs>
    <linearGradient id="${id}-body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2b3330"/>
      <stop offset=".35" stop-color="#1a201d"/>
      <stop offset="1" stop-color="#0c100e"/>
    </linearGradient>
    <linearGradient id="${id}-body2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#39423d"/>
      <stop offset=".55" stop-color="#1d2420"/>
      <stop offset="1" stop-color="#0d1210"/>
    </linearGradient>
    <linearGradient id="${id}-metal" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7d8a80"/>
      <stop offset=".45" stop-color="#4b554e"/>
      <stop offset="1" stop-color="#232a26"/>
    </linearGradient>
    <linearGradient id="${id}-rim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#5d675f"/>
      <stop offset=".5" stop-color="#2e3631"/>
      <stop offset="1" stop-color="#59645b"/>
    </linearGradient>
    <linearGradient id="${id}-spoke" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stop-color="#3f4842"/>
      <stop offset=".6" stop-color="#252c27"/>
      <stop offset="1" stop-color="#414a44"/>
    </linearGradient>
    <radialGradient id="${id}-tyre" cx=".38" cy=".3" r=".85">
      <stop offset=".55" stop-color="#151917"/>
      <stop offset=".9" stop-color="#0b0e0c"/>
      <stop offset="1" stop-color="#050706"/>
    </radialGradient>
    <linearGradient id="${id}-caliper" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#2b332e"/>
      <stop offset=".5" stop-color="#525d54"/>
      <stop offset="1" stop-color="#1b211d"/>
    </linearGradient>
    <linearGradient id="${id}-carbon" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#202723"/>
      <stop offset=".5" stop-color="#121714"/>
      <stop offset="1" stop-color="#242c27"/>
    </linearGradient>
    <linearGradient id="${id}-glass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#cfe6d6" stop-opacity=".26"/>
      <stop offset="1" stop-color="#7f9c8b" stop-opacity=".05"/>
    </linearGradient>
    <linearGradient id="${id}-edge" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${A}" stop-opacity="0"/>
      <stop offset=".35" stop-color="${A}" stop-opacity=".9"/>
      <stop offset=".7" stop-color="${A}" stop-opacity=".35"/>
      <stop offset="1" stop-color="${A}" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="${id}-shadow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#000" stop-opacity=".75"/>
      <stop offset=".6" stop-color="#000" stop-opacity=".35"/>
      <stop offset="1" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${id}-heat" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="${A}" stop-opacity=".55"/>
      <stop offset="1" stop-color="${A}" stop-opacity="0"/>
    </radialGradient>
    <filter id="${id}-blur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="6"/>
    </filter>
    <filter id="${id}-glow" x="-60%" y="-60%" width="220%" height="220%">
      <feGaussianBlur stdDeviation="2.2" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  <ellipse cx="600" cy="560" rx="420" ry="22" fill="url(#${id}-shadow)"/>

  <!-- rear wheel -->
  ${wheel({ cx: 300, cy: 442, id })}

  <!-- swingarm (single-sided) -->
  <path d="M470 366 C424 392 380 416 336 430 L330 448 C378 438 430 412 474 390 Z" fill="url(#${id}-metal)" stroke="#0a0c0b" stroke-width="1"/>
  <path d="M462 374 C420 398 382 418 344 430" fill="none" stroke="#8c978d" stroke-width="1" opacity=".35"/>
  <circle cx="462" cy="382" r="17" fill="#1a201c" stroke="#4c554e" stroke-width="2"/>
  <circle cx="462" cy="382" r="6" fill="#6d786f"/>

  <!-- chain run -->
  <path d="M470 400 L322 412" fill="none" stroke="#20261f" stroke-width="3" stroke-dasharray="2 2.6"/>
  <path d="M470 430 L322 476" fill="none" stroke="#20261f" stroke-width="3" stroke-dasharray="2 2.6"/>

  <!-- rear shock -->
  <path d="M418 330 L452 388" stroke="#39423b" stroke-width="12" stroke-linecap="round"/>
  <path d="M418 330 L452 388" stroke="${A}" stroke-width="5" stroke-linecap="round" opacity=".55"/>
  <circle cx="418" cy="330" r="7" fill="#111613" stroke="#4a544c" stroke-width="1.5"/>

  <!-- engine / crankcase -->
  <path d="M548 322 L692 314 L730 340 L738 402 L712 466 L632 478 L576 456 L552 402 Z" fill="url(#${id}-metal)" stroke="#0a0c0b" stroke-width="1"/>
  <path d="M566 334 L688 326" stroke="#9aa79c" stroke-width="1" opacity=".3"/>
  <g stroke="#161c18" stroke-width="2.5" opacity=".8">
    <path d="M576 352 L700 344"/><path d="M578 364 L704 356"/><path d="M580 376 L708 368"/>
  </g>
  <circle cx="650" cy="410" r="46" fill="#1a211c" stroke="#4a544c" stroke-width="2"/>
  <circle cx="650" cy="410" r="34" fill="none" stroke="#333c36" stroke-width="1.5"/>
  <g fill="#5d685f">${bolts(38, 10, 2)}</g>
  <circle cx="650" cy="410" r="13" fill="#0f1411" stroke="#39423b" stroke-width="1.5"/>
  <text x="650" y="452" text-anchor="middle" fill="#7f8a81" font-family="JetBrains Mono, monospace" font-size="7" letter-spacing="2">998 SC</text>

  <!-- exhaust headers + underslung canister -->
  <g fill="none" stroke="#5b665d" stroke-width="5" stroke-linecap="round" opacity=".9">
    <path d="M566 350 C540 386 546 424 588 452"/>
    <path d="M578 344 C552 388 558 430 600 462"/>
  </g>
  <path d="M596 462 C640 480 700 480 748 464 L744 448 C700 462 646 462 604 446 Z" fill="url(#${id}-metal)" stroke="#0a0c0b" stroke-width="1"/>
  <ellipse cx="752" cy="456" rx="8" ry="13" fill="#0d1210" stroke="${A}" stroke-width="1.5" opacity=".85"/>

  <!-- trellis frame -->
  <g fill="none" stroke="#6d7d3c" stroke-width="4" stroke-linecap="round" opacity=".95">
    <path d="M792 302 L706 322 L640 300 L560 334 L474 382"/>
    <path d="M706 322 L676 268 L520 262"/>
    <path d="M640 300 L610 268"/>
    <path d="M560 334 L520 300 L474 382"/>
    <path d="M474 382 L438 306 L470 268"/>
    <path d="M792 302 L748 276"/>
  </g>
  <g fill="none" stroke="${A}" stroke-width="1" stroke-linecap="round" opacity=".45">
    <path d="M792 300 L706 320 L640 298 L560 332 L474 380"/>
    <path d="M706 320 L676 266 L520 260"/>
  </g>

  <!-- tail -->
  <path d="M222 292 C214 278 220 262 236 258 L350 244 C372 241 388 252 392 272 L398 292 L470 300 L478 332 L396 332 C340 332 276 318 240 306 Z"
        fill="url(#${id}-body)" stroke="#0a0c0b" stroke-width="1"/>
  <path d="M236 262 L348 248 C364 246 376 254 379 270" fill="none" stroke="url(#${id}-edge)" stroke-width="1.5"/>
  <path d="M392 292 L470 300 L474 314 L394 306 Z" fill="#0d1210" opacity=".85"/>
  <path d="M392 292 L470 300" stroke="#4b554e" stroke-width="1"/>
  <text x="300" y="300" fill="#8b968c" font-family="JetBrains Mono, monospace" font-size="7" letter-spacing="3" opacity=".8">H2R</text>

  <!-- seat pad -->
  <path d="M396 286 C420 292 448 296 474 296 L478 314 C446 314 416 308 392 300 Z" fill="#171d19" stroke="#333b35" stroke-width="1"/>
  <path d="M404 294 C428 300 450 303 470 303" stroke="#3d463f" stroke-width="1" stroke-dasharray="2 3"/>

  <!-- tank -->
  <path d="M466 292 C470 270 486 256 508 250 L600 238 C622 235 640 239 654 248 L694 270 L702 300 L640 316 C580 322 510 312 480 302 Z"
        fill="url(#${id}-body2)" stroke="#0a0c0b" stroke-width="1"/>
  <path d="M480 284 C486 264 500 254 516 250 L600 240 C620 237 636 241 648 249" fill="none" stroke="url(#${id}-edge)" stroke-width="1.6"/>
  <path d="M500 262 C540 254 600 248 646 252" fill="none" stroke="#8e9a90" stroke-width="1" opacity=".22"/>
  <text x="556" y="286" fill="#a7b3a8" font-family="JetBrains Mono, monospace" font-size="7.5" letter-spacing="2.4" opacity=".9">KAWASAKI</text>

  <!-- side fairing -->
  <path d="M700 300 L742 252 C780 240 830 232 872 246 C918 262 962 296 988 330 C992 344 984 356 968 364 L900 392 C866 404 830 410 796 410 L720 408 C690 406 664 396 646 380 L620 356 L614 330 C614 316 620 306 632 298 Z"
        fill="url(#${id}-body)" stroke="#0a0c0b" stroke-width="1"/>
  <path d="M700 300 L742 252 C780 240 830 232 872 246 C918 262 962 296 988 330"
        fill="none" stroke="url(#${id}-edge)" stroke-width="2"/>
  <path d="M632 298 C650 286 676 276 706 272" fill="none" stroke="#4d574f" stroke-width="1" opacity=".5"/>

  <!-- ram-air intake -->
  <path d="M742 288 C776 280 812 282 840 292 L836 318 C806 308 774 306 746 312 Z" fill="#0a0e0c" stroke="#39423b" stroke-width="1"/>
  <g stroke="#2a332d" stroke-width="1.5">
    <path d="M756 288 L758 312"/><path d="M774 285 L776 310"/><path d="M792 284 L794 309"/><path d="M810 285 L812 310"/>
  </g>
  <path d="M742 288 C776 280 812 282 840 292" fill="none" stroke="${A}" stroke-width="1" opacity=".5"/>

  <!-- fairing lower + belly -->
  <path d="M646 380 L720 408 C752 414 792 414 828 406 L806 436 C774 452 730 456 700 448 L660 438 C640 432 630 418 626 400 Z"
        fill="url(#${id}-carbon)" stroke="#0a0c0b" stroke-width="1"/>
  <path d="M646 380 L720 408 C752 414 792 414 828 406" fill="none" stroke="#5f6a61" stroke-width="1" opacity=".35"/>

  <!-- winglets -->
  <g fill="url(#${id}-carbon)" stroke="#3d463f" stroke-width="1">
    <path d="M806 330 C842 320 882 330 906 350 L888 362 C862 346 832 340 802 344 Z"/>
    <path d="M796 360 C830 352 866 360 888 378 L872 390 C848 374 822 369 794 373 Z"/>
  </g>
  <path d="M806 330 C842 320 882 330 906 350" fill="none" stroke="${A}" stroke-width="1.2" opacity=".7"/>
  <path d="M796 360 C830 352 866 360 888 378" fill="none" stroke="${A}" stroke-width="1" opacity=".45"/>

  <!-- windscreen -->
  <path d="M744 250 C782 232 830 224 870 238 L890 248 C850 234 800 240 760 258 Z" fill="url(#${id}-glass)" stroke="#9db3a5" stroke-width="1" opacity=".9"/>
  <path d="M756 252 C790 238 828 232 862 242" fill="none" stroke="#e6f2e9" stroke-width="1" opacity=".35"/>

  <!-- nose detail -->
  <path d="M948 318 C962 330 972 344 976 356" fill="none" stroke="${A}" stroke-width="1.4" opacity=".65"/>
  <path d="M930 300 C948 312 962 328 970 344" fill="none" stroke="#7c887e" stroke-width="1" opacity=".3"/>

  <!-- front fork -->
  <path d="M788 300 L850 430" stroke="#1a201c" stroke-width="16" stroke-linecap="round"/>
  <path d="M796 300 L858 430" stroke="url(#${id}-metal)" stroke-width="10" stroke-linecap="round"/>
  <path d="M800 300 L862 430" stroke="#c3cec4" stroke-width="1" opacity=".35"/>
  <circle cx="850" cy="430" r="9" fill="#0e1310" stroke="#5b665d" stroke-width="1.5"/>

  <!-- front fender -->
  <path d="M752 408 A112 112 0 0 1 968 408 L950 400 A94 94 0 0 0 770 400 Z" fill="url(#${id}-body)" stroke="#0a0c0b" stroke-width="1"/>
  <path d="M756 404 A108 108 0 0 1 964 404" fill="none" stroke="url(#${id}-edge)" stroke-width="1.4"/>

  <!-- front wheel -->
  ${wheel({ cx: 860, cy: 442, id, front: true })}
  ${caliper(798, 402, -26)}

  <!-- headlight-less nose shadow + decals -->
  <text x="836" y="368" fill="${A}" font-family="JetBrains Mono, monospace" font-size="17" font-weight="700" letter-spacing="1">H2R</text>
  <text x="838" y="382" fill="#8b968c" font-family="JetBrains Mono, monospace" font-size="6" letter-spacing="2.4">SUPERCHARGED</text>
  <path d="M832 390 L900 390" stroke="#4d574f" stroke-width="1" opacity=".5"/>

  <!-- accent glow under the body -->
  <ellipse cx="700" cy="470" rx="210" ry="40" fill="url(#${id}-heat)" filter="url(#${id}-blur)" opacity=".55"/>

  <!-- top edge light -->
  <g filter="url(#${id}-glow)" opacity=".9">
    <path d="M236 258 L350 244 C372 241 388 252 392 272" fill="none" stroke="${A}" stroke-width="1" opacity=".35"/>
    <path d="M508 250 L600 238 C622 235 640 239 654 248" fill="none" stroke="${A}" stroke-width="1" opacity=".4"/>
    <path d="M742 252 C780 240 830 232 872 246" fill="none" stroke="${A}" stroke-width="1" opacity=".5"/>
  </g>

  ${compact ? "" : `<g opacity=".55" font-family="JetBrains Mono, monospace" fill="#6f7a70" font-size="6.5" letter-spacing="2">
    <text x="196" y="520">1,450 MM</text>
    <path d="M200 508 L200 530 M196 530 L204 530" stroke="#4a544c" stroke-width="1"/>
    <path d="M206 500 L960 500" stroke="#39423b" stroke-width="1" stroke-dasharray="1 5"/>
  </g>`}
</svg>`;
}
