/**
 * Original inline SVG illustration of the Kawasaki Ninja H2R.
 * Technical-poster style — no external assets, no photography.
 */
export function bikeSVG() {
  return /* html */ `
<svg class="bike" viewBox="0 0 1400 760" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Technical side-profile illustration of the Kawasaki Ninja H2R">
  <defs>
    <linearGradient id="h2r-body" x1="740" y1="250" x2="640" y2="540" gradientUnits="userSpaceOnUse">
      <stop stop-color="#3a403a"/>
      <stop offset="0.28" stop-color="#161a16"/>
      <stop offset="0.62" stop-color="#0b0d0b"/>
      <stop offset="1" stop-color="#242924"/>
    </linearGradient>
    <linearGradient id="h2r-body-hi" x1="420" y1="270" x2="620" y2="430" gradientUnits="userSpaceOnUse">
      <stop stop-color="#59645a"/>
      <stop offset="0.35" stop-color="#222722"/>
      <stop offset="1" stop-color="#0a0c0a"/>
    </linearGradient>
    <linearGradient id="h2r-tank" x1="500" y1="270" x2="660" y2="350" gradientUnits="userSpaceOnUse">
      <stop stop-color="#4c554c"/>
      <stop offset="0.22" stop-color="#222822"/>
      <stop offset="0.55" stop-color="#0d100d"/>
      <stop offset="1" stop-color="#2b302b"/>
    </linearGradient>
    <linearGradient id="h2r-tail" x1="760" y1="300" x2="1100" y2="380" gradientUnits="userSpaceOnUse">
      <stop stop-color="#313731"/>
      <stop offset="0.5" stop-color="#121512"/>
      <stop offset="1" stop-color="#262b26"/>
    </linearGradient>
    <linearGradient id="h2r-glass" x1="330" y1="215" x2="420" y2="285" gradientUnits="userSpaceOnUse">
      <stop stop-color="#a9c4c1" stop-opacity=".38"/>
      <stop offset="0.4" stop-color="#435451" stop-opacity=".25"/>
      <stop offset="1" stop-color="#0c0f0d" stop-opacity=".6"/>
    </linearGradient>
    <linearGradient id="h2r-metal" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#8c948b"/>
      <stop offset="0.35" stop-color="#333833"/>
      <stop offset="0.7" stop-color="#171a17"/>
      <stop offset="1" stop-color="#5a6159"/>
    </linearGradient>
    <linearGradient id="h2r-fork" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#2f342f"/>
      <stop offset="0.4" stop-color="#8f7c4d"/>
      <stop offset="0.46" stop-color="#d8c187"/>
      <stop offset="0.66" stop-color="#5d5033"/>
      <stop offset="1" stop-color="#151714"/>
    </linearGradient>
    <radialGradient id="h2r-tire" cx="0.5" cy="0.42" r="0.68">
      <stop stop-color="#1b1e1b"/>
      <stop offset="0.72" stop-color="#0d0f0d"/>
      <stop offset="1" stop-color="#030403"/>
    </radialGradient>
    <radialGradient id="h2r-shadow" cx="0.5" cy="0.5" r="0.5">
      <stop stop-color="#000" stop-opacity=".85"/>
      <stop offset="1" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="h2r-glow" cx="0.5" cy="0.5" r="0.5">
      <stop stop-color="#b6ff2e" stop-opacity=".38"/>
      <stop offset="0.55" stop-color="#b6ff2e" stop-opacity=".08"/>
      <stop offset="1" stop-color="#b6ff2e" stop-opacity="0"/>
    </radialGradient>
    <pattern id="h2r-carbon" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="10" height="10" fill="#0b0d0b"/>
      <path d="M0 0h5v5H0zM5 5h5v5H5z" fill="#1e221e"/>
    </pattern>
    <filter id="h2r-blur" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="18"/>
    </filter>
    <filter id="h2r-blur-sm" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="5"/>
    </filter>
  </defs>

  <!-- ground shadow / glow -->
  <ellipse cx="700" cy="704" rx="540" ry="34" fill="url(#h2r-shadow)"/>
  <ellipse cx="690" cy="690" rx="430" ry="90" fill="url(#h2r-glow)"/>

  <!-- ============ REAR WHEEL ============ -->
  <g class="bike-wheel" data-cx="1080" data-cy="570">
    <circle cx="1080" cy="570" r="150" fill="url(#h2r-tire)" stroke="#171a17" stroke-width="2"/>
    <circle cx="1080" cy="570" r="150" stroke="#2c312c" stroke-width="1" stroke-dasharray="3 6" opacity=".5"/>
    <circle cx="1080" cy="570" r="131" stroke="#0a0c0a" stroke-width="9" opacity=".8"/>
    <circle cx="1080" cy="570" r="118" fill="none" stroke="#b6ff2e" stroke-width="1.6" opacity=".55"/>
    <circle cx="1080" cy="570" r="104" fill="none" stroke="#3b423a" stroke-width="1.4"/>
    <circle cx="1080" cy="570" r="96" fill="none" stroke="#222722" stroke-width="8"/>
    <!-- rear disc -->
    <circle cx="1080" cy="570" r="80" fill="none" stroke="#5a6158" stroke-width="5" opacity=".55"/>
    <circle cx="1080" cy="570" r="80" fill="none" stroke="#1a1e1a" stroke-width="1" stroke-dasharray="2 5"/>
    <circle cx="1080" cy="570" r="58" fill="none" stroke="#232823" stroke-width="1"/>
    <g stroke="#5c645a" stroke-width="2" opacity=".55">
      <path d="M1080 474v96M984 570h96M1012 502l136 136M1148 502 1012 638"/>
    </g>
    <g fill="#323832">
      <rect x="1077" y="480" width="6" height="24" rx="3"/>
      <rect x="1077" y="636" width="6" height="24" rx="3"/>
      <rect x="984" y="567" width="24" height="6" rx="3"/>
      <rect x="1152" y="567" width="24" height="6" rx="3"/>
      <rect x="1014" y="500" width="6" height="20" rx="3" transform="rotate(45 1017 510)"/>
      <rect x="1140" y="620" width="6" height="20" rx="3" transform="rotate(45 1143 630)"/>
      <rect x="1140" y="500" width="6" height="20" rx="3" transform="rotate(-45 1143 510)"/>
      <rect x="1014" y="620" width="6" height="20" rx="3" transform="rotate(-45 1017 630)"/>
    </g>
    <circle cx="1080" cy="570" r="30" fill="#141814" stroke="#3a4139" stroke-width="1.5"/>
    <circle cx="1080" cy="570" r="6" fill="#b6ff2e"/>
    <circle cx="1080" cy="570" r="22" fill="none" stroke="#b6ff2e" stroke-opacity=".35" stroke-width="1"/>
  </g>

  <!-- ============ FRONT WHEEL ============ -->
  <g class="bike-wheel" data-cx="330" data-cy="570">
    <circle cx="330" cy="570" r="150" fill="url(#h2r-tire)" stroke="#171a17" stroke-width="2"/>
    <circle cx="330" cy="570" r="150" stroke="#2c312c" stroke-width="1" stroke-dasharray="3 6" opacity=".5"/>
    <circle cx="330" cy="570" r="131" stroke="#0a0c0a" stroke-width="9" opacity=".8"/>
    <circle cx="330" cy="570" r="118" fill="none" stroke="#b6ff2e" stroke-width="1.6" opacity=".55"/>
    <circle cx="330" cy="570" r="104" fill="none" stroke="#3b423a" stroke-width="1.4"/>
    <circle cx="330" cy="570" r="96" fill="none" stroke="#222722" stroke-width="8"/>
    <!-- twin front discs -->
    <circle cx="330" cy="570" r="82" fill="none" stroke="#6a7168" stroke-width="4" opacity=".5"/>
    <circle cx="330" cy="570" r="82" fill="none" stroke="#1a1e1a" stroke-width="1" stroke-dasharray="2 4"/>
    <circle cx="330" cy="570" r="60" fill="none" stroke="#222722" stroke-width="1"/>
    <g stroke="#5c645a" stroke-width="2" opacity=".5">
      <path d="M330 474v96M234 570h96M262 502l136 136M398 502 262 638"/>
    </g>
    <circle cx="330" cy="570" r="28" fill="#141814" stroke="#3a4139" stroke-width="1.5"/>
    <circle cx="330" cy="570" r="6" fill="#b6ff2e"/>
    <circle cx="330" cy="570" r="20" fill="none" stroke="#b6ff2e" stroke-opacity=".35"/>
  </g>

  <!-- ============ FRONT FENDER ============ -->
  <path d="M206 500 C232 428 292 394 366 402 C402 406 430 424 448 452 L424 462 C402 438 374 428 344 428 C286 428 244 456 228 508Z" fill="url(#h2r-body-hi)" stroke="#b6ff2e" stroke-opacity=".35"/>
  <path d="M228 508 C244 456 286 428 344 428" stroke="#b6ff2e" stroke-opacity=".7" stroke-width="1.5"/>

  <!-- ============ FRONT FORK ============ -->
  <path d="M424 316 L352 554" stroke="#141714" stroke-width="18" stroke-linecap="round"/>
  <path d="M424 316 L352 554" stroke="url(#h2r-fork)" stroke-width="9" stroke-linecap="round"/>
  <path d="M416 330 L360 530" stroke="#d6e0d3" stroke-width="1" opacity=".22"/>
  <g class="bike-caliper">
    <rect x="304" y="452" width="34" height="58" rx="8" fill="#1a1e1a" stroke="#b6ff2e" stroke-opacity=".5"/>
    <rect x="312" y="462" width="18" height="38" rx="4" fill="#0b0d0b"/>
    <circle cx="321" cy="470" r="2" fill="#b6ff2e"/>
    <circle cx="321" cy="492" r="2" fill="#b6ff2e"/>
  </g>
  <path d="M424 316 C452 296 462 280 468 262" stroke="#1b1f1b" stroke-width="10" stroke-linecap="round"/>
  <path d="M446 296 L492 286" stroke="#2d332d" stroke-width="7" stroke-linecap="round"/>

  <!-- ============ REAR SWINGARM / CHAIN ============ -->
  <path d="M726 500 L1044 566 L1080 570 L1076 596 L1016 590 L716 536Z" fill="#20251f" stroke="#3a4139" stroke-width="1.2"/>
  <path d="M748 516 L1040 576" stroke="#b6ff2e" stroke-opacity=".28" stroke-width="2"/>
  <path d="M762 574 L1040 610" stroke="#4a5148" stroke-width="5" stroke-linecap="round"/>
  <path d="M762 574 L1040 610" stroke="#151815" stroke-width="1" stroke-dasharray="8 4"/>
  <circle cx="762" cy="574" r="22" fill="#151815" stroke="#464e44"/>
  <circle cx="762" cy="574" r="7" fill="#b6ff2e" opacity=".8"/>
  <!-- rear shock -->
  <path d="M864 400 L942 514" stroke="#101310" stroke-width="12" stroke-linecap="round"/>
  <path d="M872 412 L934 504" stroke="#8a9a3e" stroke-width="5" stroke-linecap="round"/>
  <g stroke="#b6ff2e" stroke-width="2" opacity=".5">
    <path d="M880 428l14 4M888 442l14 4M896 456l14 4M904 470l14 4M912 484l14 4"/>
  </g>

  <!-- ============ ENGINE / SUPERCHARGER ============ -->
  <path d="M556 402 L780 396 L832 456 L812 538 L632 548 L552 498Z" fill="#171b17" stroke="#30362f" stroke-width="1.4"/>
  <g stroke="#2b312a" stroke-width="5" opacity=".9">
    <path d="M572 428 L792 424"/>
    <path d="M568 446 L800 442"/>
    <path d="M566 464 L804 460"/>
    <path d="M570 482 L802 478"/>
    <path d="M580 500 L794 496"/>
  </g>
  <path d="M640 402 L632 548" stroke="#0a0c0a" stroke-width="10"/>
  <path d="M728 398 L736 548" stroke="#0a0c0a" stroke-width="10"/>
  <path d="M598 540 L692 544 L700 566 L604 562Z" fill="#202520" stroke="#363d35"/>

  <!-- supercharger cutaway -->
  <g class="bike-charger">
    <circle cx="586" cy="452" r="46" fill="#0b0e0b" stroke="#b6ff2e" stroke-opacity=".65" stroke-width="1.5"/>
    <circle cx="586" cy="452" r="37" fill="none" stroke="#394034" stroke-width="1"/>
    <g id="bike-charger-blades" style="transform-origin:586px 452px">
      <path d="M586 452 C602 430 626 424 640 432 C622 442 608 448 586 452Z" fill="#b6ff2e" opacity=".75"/>
      <path d="M586 452 C608 468 614 492 606 506 C596 488 590 474 586 452Z" fill="#b6ff2e" opacity=".6"/>
      <path d="M586 452 C570 474 546 480 532 472 C550 462 564 456 586 452Z" fill="#b6ff2e" opacity=".75"/>
      <path d="M586 452 C564 436 558 412 566 398 C576 416 582 430 586 452Z" fill="#b6ff2e" opacity=".6"/>
    </g>
    <circle cx="586" cy="452" r="8" fill="#b6ff2e"/>
    <circle cx="586" cy="452" r="54" fill="none" stroke="#b6ff2e" stroke-opacity=".15" stroke-dasharray="2 6"/>
  </g>

  <!-- ============ TRELLIS FRAME ============ -->
  <g stroke="#6f7f38" stroke-width="3.2" opacity=".85" stroke-linecap="round">
    <path d="M520 330 L620 360 L694 336"/>
    <path d="M560 372 L640 412 L704 372"/>
    <path d="M620 360 L640 412"/>
    <path d="M694 336 L760 388 L740 446"/>
    <path d="M640 412 L740 446"/>
    <path d="M704 372 L760 388"/>
    <path d="M520 330 L548 390 L640 412"/>
  </g>
  <g stroke="#b6ff2e" stroke-width="1" opacity=".28">
    <path d="M520 330 L620 360 L694 336 L760 388"/>
    <path d="M560 372 L640 412 L740 446"/>
  </g>

  <!-- ============ EXHAUST ============ -->
  <path d="M838 470 C940 462 1040 430 1128 380" stroke="#101310" stroke-width="24" stroke-linecap="round"/>
  <path d="M838 470 C940 462 1040 430 1128 380" stroke="url(#h2r-metal)" stroke-width="14" stroke-linecap="round"/>
  <path d="M838 470 C940 462 1040 430 1128 380" stroke="#f2f6ee" stroke-opacity=".18" stroke-width="2" stroke-linecap="round"/>
  <ellipse cx="1132" cy="378" rx="11" ry="17" transform="rotate(-24 1132 378)" fill="#050605" stroke="#6b736a"/>
  <ellipse cx="1132" cy="378" rx="6" ry="11" transform="rotate(-24 1132 378)" fill="#151815"/>

  <!-- ============ BELLY PAN ============ -->
  <path d="M446 474 C512 520 622 542 736 520 L768 462 L716 448 L620 470 L528 464Z" fill="url(#h2r-body)" stroke="#3a4139" stroke-width="1.2"/>
  <path d="M452 480 C520 522 624 540 730 520" stroke="#b6ff2e" stroke-width="2" opacity=".6"/>
  <path d="M500 486 L700 502" stroke="#0a0c0a" stroke-width="8" opacity=".5"/>
  <path d="M522 468 C560 492 620 500 690 488" stroke="#5d665c" stroke-width="1" opacity=".35"/>

  <!-- ============ MAIN FAIRING ============ -->
  <path d="M196 356 C214 300 268 262 340 250 L452 244 C520 244 570 272 606 314 L670 390 C710 418 748 436 770 454 L732 516 L640 532 L520 516 C420 498 320 452 258 416 C222 396 202 378 196 356Z" fill="url(#h2r-body)" stroke="#3d443c" stroke-width="1.3"/>
  <path d="M196 356 C214 300 268 262 340 250 L452 244 C520 244 570 272 606 314" stroke="#8c978b" stroke-opacity=".5" stroke-width="1.4"/>
  <path d="M214 352 C232 306 280 274 344 262" stroke="#e6eee2" stroke-opacity=".28" stroke-width="2"/>
  <path d="M244 412 C330 454 430 486 530 502 L640 520" stroke="#0a0c0a" stroke-width="2" opacity=".6"/>
  <path d="M612 324 C650 356 678 396 712 422" stroke="#b6ff2e" stroke-opacity=".35" stroke-width="1.5"/>

  <!-- carbon lower -->
  <path d="M452 470 C510 502 590 520 676 518 L720 454 L660 430 L570 458Z" fill="url(#h2r-carbon)" opacity=".55"/>
  <path d="M660 430 C690 452 714 470 738 482" stroke="#b6ff2e" stroke-opacity=".35"/>

  <!-- side vent -->
  <g>
    <path d="M472 390 C520 404 564 424 600 448 L586 470 C540 446 500 428 458 416Z" fill="#0a0c0a" stroke="#2f352e"/>
    <g stroke="#4b534a" stroke-width="2" opacity=".6">
      <path d="M486 404 L474 422M504 410 L492 428M522 417 L510 435M540 425 L528 443M558 433 L546 451"/>
    </g>
  </g>

  <!-- ============ RAM AIR / NOSE ============ -->
  <path d="M202 336 C224 300 258 278 296 270 L322 310 C288 322 264 342 250 370Z" fill="#080a08" stroke="#333a32"/>
  <path d="M214 338 C232 314 254 296 280 286" stroke="#b6ff2e" stroke-opacity=".55" stroke-width="2"/>
  <ellipse cx="240" cy="335" rx="15" ry="26" transform="rotate(24 240 335)" fill="#020302" stroke="#5b6458" stroke-width="1.5"/>
  <ellipse cx="240" cy="335" rx="7" ry="16" transform="rotate(24 240 335)" fill="#0e110e"/>
  <path d="M272 290 L310 300" stroke="#6b756a" stroke-opacity=".5"/>

  <!-- eyebrow / position strip -->
  <path d="M300 276 C338 262 386 258 420 266" stroke="#cfe0c9" stroke-opacity=".4" stroke-width="3" stroke-linecap="round"/>
  <path d="M316 286 C350 274 390 272 418 278" stroke="#b6ff2e" stroke-opacity=".4" stroke-width="1"/>

  <!-- ============ WINDSCREEN ============ -->
  <path d="M318 244 C348 218 396 210 430 224 L470 262 L480 288 L432 282 L372 280 L332 268Z" fill="url(#h2r-glass)" stroke="#7d8d86" stroke-opacity=".45" stroke-width="1"/>
  <path d="M338 240 C366 222 400 218 424 228" stroke="#e9fff6" stroke-opacity=".4" stroke-width="1.5"/>
  <path d="M392 224 C412 234 432 252 446 268" stroke="#cfeee6" stroke-opacity=".16" stroke-width="4"/>

  <!-- ============ TANK ============ -->
  <path d="M424 300 C466 270 530 254 594 260 C632 264 662 282 682 312 L700 346 L674 364 L560 366 C510 366 470 348 444 322Z" fill="url(#h2r-tank)" stroke="#4b544a" stroke-width="1.4"/>
  <path d="M448 300 C488 278 540 266 588 270" stroke="#dbe6d6" stroke-opacity=".38" stroke-width="2"/>
  <path d="M492 284 C540 272 590 274 626 288" stroke="#0a0c0a" stroke-opacity=".6" stroke-width="1.5"/>
  <path d="M580 360 C620 344 656 330 682 312" stroke="#b6ff2e" stroke-opacity=".28" stroke-width="2"/>

  <!-- ============ TAIL ============ -->
  <path d="M694 320 C760 292 848 278 944 282 L1076 292 L1160 322 L1204 346 L1184 376 L1090 400 L980 420 L858 420 L760 394 L716 354Z" fill="url(#h2r-tail)" stroke="#3c433b" stroke-width="1.3"/>
  <path d="M710 326 C778 300 860 288 950 292 L1072 302" stroke="#9aa69a" stroke-opacity=".33" stroke-width="1.5"/>
  <path d="M746 372 C820 386 900 384 986 370 L1082 348" stroke="#b6ff2e" stroke-opacity=".35" stroke-width="1.5"/>
  <path d="M808 342 C840 332 878 326 918 326 L982 330 L948 350 L846 360Z" fill="#0d0f0d" stroke="#363d35" opacity=".9"/>
  <path d="M746 380 C760 396 786 406 816 410" stroke="#5c655a" stroke-opacity=".4"/>

  <!-- tail light -->
  <path d="M1176 346 L1204 346 L1192 362 L1170 362Z" fill="#ff4b4b" opacity=".8"/>
  <path d="M1176 346 L1204 346" stroke="#ff8a8a" stroke-width="1"/>

  <!-- rear hugger -->
  <path d="M940 560 C980 520 1040 500 1092 514 L1098 540 C1048 530 1000 548 968 580Z" fill="#141714" stroke="#2c322b"/>

  <!-- ============ DECALS ============ -->
  <text x="498" y="338" fill="#dbe6d6" fill-opacity=".82" font-family="Archivo, Arial, sans-serif" font-size="38" font-weight="800" font-style="italic" letter-spacing="-1.5" transform="rotate(-7 498 338)">Ninja</text>
  <text x="628" y="318" fill="#98a693" fill-opacity=".55" font-family="Archivo, Arial, sans-serif" font-size="11" font-weight="600" letter-spacing="2.4" transform="rotate(-3 628 318)">KAWASAKI</text>
  <text x="1086" y="372" fill="#b6ff2e" font-family="Archivo, Arial, sans-serif" font-size="30" font-weight="800" font-style="italic" letter-spacing="-1">H2R</text>
  <text x="388" y="470" fill="#b6ff2e" fill-opacity=".6" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="1.8">SUPERCHARGED</text>
  <path d="M386 480 L466 480" stroke="#b6ff2e" stroke-opacity=".4"/>

  <!-- ============ WINGLETS ============ -->
  <g class="bike-winglets">
    <path d="M286 392 L206 416 L242 442 L326 418 Z" fill="#1c211c" stroke="#b6ff2e" stroke-opacity=".55" stroke-width="1.3"/>
    <path d="M282 402 L228 420 L246 432 L312 414Z" fill="#0c0e0c" opacity=".8"/>
    <path d="M268 424 L198 448 L230 470 L310 444Z" fill="#161a16" stroke="#5c645a" stroke-width="1"/>
  </g>

  <!-- bolts / detail -->
  <g fill="#5a6258" opacity=".5">
    <circle cx="356" cy="286" r="2.2"/>
    <circle cx="392" cy="408" r="2.2"/>
    <circle cx="604" cy="516" r="2.2"/>
    <circle cx="734" cy="500" r="2.2"/>
    <circle cx="1052" cy="330" r="2.2"/>
  </g>
  <path d="M330 250 L340 236" stroke="#b6ff2e" stroke-opacity=".5" stroke-width="1.5"/>

  <!-- technical annotation ticks (decorative) -->
  <g stroke="#b6ff2e" stroke-opacity=".18">
    <path d="M586 452 L586 452" />
    <path d="M1246 292 L1272 292 M1246 292 L1246 286" />
    <path d="M1246 692 L1272 692 M1246 692 L1246 686" />
    <path d="M1272 292 L1272 692" stroke-dasharray="2 6"/>
  </g>
</svg>`;
}
