/** Flat line illustration of a person working at a laptop, in the brand colours. */
export function FaqIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 420"
      role="img"
      aria-label="Illustration of a person working at a laptop"
      className={className}
    >
      {/* Desk */}
      <rect x="20" y="248" width="300" height="10" rx="4" fill="#fff" />
      <rect x="36" y="258" width="8" height="132" fill="#fff" />
      <rect x="298" y="258" width="8" height="132" fill="#fff" />
      <rect x="36" y="318" width="270" height="4" fill="#fff" opacity="0.5" />

      {/* Laptop (lid faces us) */}
      <rect x="92" y="238" width="176" height="10" rx="4" fill="#3a3d52" />
      <g transform="rotate(-7 100 238)">
        <rect x="100" y="146" width="136" height="92" rx="7" fill="#8f91a0" />
        <circle cx="168" cy="192" r="11" fill="#f58a2e" />
        <circle cx="168" cy="192" r="5" fill="#fff" opacity="0.9" />
      </g>

      {/* Mug */}
      <rect x="276" y="220" width="18" height="28" rx="4" fill="#fff" />
      <path d="M294 227c9 0 9 14 0 14" fill="none" stroke="#fff" strokeWidth="3" />
      <path
        d="M281 212c-4-5 4-8 0-13M289 212c-4-5 4-8 0-13"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.6"
      />

      {/* Chair */}
      <rect x="330" y="302" width="92" height="12" rx="6" fill="#fff" />
      <rect x="418" y="212" width="11" height="100" rx="5" fill="#fff" />
      <rect x="372" y="314" width="8" height="64" fill="#fff" />
      <rect x="338" y="378" width="76" height="8" rx="4" fill="#fff" />
      <circle cx="344" cy="394" r="6" fill="#fff" />
      <circle cx="408" cy="394" r="6" fill="#fff" />

      {/* Legs and shoes */}
      <path d="M356 308h-52" stroke="#1b1d33" strokeWidth="26" strokeLinecap="round" />
      <path d="M304 312v64" stroke="#1b1d33" strokeWidth="22" strokeLinecap="round" />
      <path d="M284 388c0-10 12-14 28-14 8 0 12 6 12 12s-4 6-12 6h-22c-4 0-6-1-6-4Z" fill="#f58a2e" />

      {/* Torso, arm, hand */}
      <rect x="346" y="188" width="82" height="126" rx="32" fill="#f58a2e" />
      <path d="M366 222 316 246" stroke="#f58a2e" strokeWidth="22" strokeLinecap="round" />
      <circle cx="306" cy="250" r="11" fill="#f2c9a7" />

      {/* Head and hair */}
      <circle cx="388" cy="162" r="27" fill="#f2c9a7" />
      <g fill="#1b1d33">
        <circle cx="372" cy="142" r="14" />
        <circle cx="390" cy="134" r="16" />
        <circle cx="408" cy="146" r="14" />
        <circle cx="364" cy="158" r="9" />
        <circle cx="410" cy="164" r="10" />
      </g>
      <circle cx="374" cy="164" r="2.6" fill="#1b1d33" />
      <path d="M372 177c5 4 11 4 15 0" fill="none" stroke="#1b1d33" strokeWidth="2.2" strokeLinecap="round" />

      {/* Little sparks */}
      <g stroke="#f58a2e" strokeWidth="3" strokeLinecap="round">
        <path d="M262 400l-8 10M274 404l-4 12M252 392l-12 4" />
      </g>
    </svg>
  );
}
