// The IGDISCO assistant mascot (the "thinking" pose with a question mark).
export default function Mascot({ size = 72, label }: { size?: number; label?: string }) {
  return (
    <svg width={size} height={Math.round((size * 169) / 150)} style={{ display: "block", flexShrink: 0, overflow: "visible" }} viewBox="-8 -14 176 198" {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}>
      <defs>
        <linearGradient id="gM11" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4E8FE6" />
          <stop offset="0.4" stopColor="#0C51A3" />
          <stop offset="1" stopColor="#662D91" />
        </linearGradient>
        <linearGradient id="shM11" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.22" />
          <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <filter id="eye11" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <ellipse cx="62" cy="172" rx="14" ry="7" fill="#0A1F4F" />
      <ellipse cx="98" cy="172" rx="14" ry="7" fill="#0A1F4F" />
      <g className="dk-bob">
        <ellipse cx="17" cy="104" rx="10" ry="16" transform="rotate(18 17 104)" fill="#0C51A3" stroke="#0A1F4F" strokeWidth="5" />
        <ellipse cx="143" cy="104" rx="10" ry="16" transform="rotate(-18 143 104)" fill="#0C51A3" stroke="#0A1F4F" strokeWidth="5" />
        <g transform="translate(80 10.6) rotate(-6) scale(0.28)">
          <path fillRule="evenodd" fill="#00B3F0" stroke="#0A1F4F" strokeWidth="12" strokeLinejoin="round" paintOrder="stroke" d="M59.4 52.8 L19.2 17.0 L16.9 19.4 L15.7 20.3 L11.7 22.9 L9.8 23.8 L6.8 24.9 L4.5 25.4 L2.3 25.7 L-2.3 25.7 L-4.0 25.5 L-6.9 24.9 L-8.5 24.3 L-10.6 23.5 L-13.5 21.8 L-16.2 19.9 L-18.8 17.4 L-19.0 17.4 L-53.9 47.4 L-59.6 52.3 L-59.5 52.5 L-52.1 53.7 L-48.2 54.2 L-43.4 54.4 L-43.2 54.5 L-36.5 54.5 L-36.4 54.4 L-33.3 54.3 L-27.9 53.5 L-23.4 52.4 L-20.0 51.4 L-17.1 50.2 L-14.5 48.9 L-10.8 46.6 L-7.2 43.8 L-4.3 41.0 L-2.7 39.1 L-0.1 35.6 L0.1 35.5 L2.7 39.1 L5.0 41.8 L7.7 44.5 L10.3 46.7 L13.7 49.0 L16.9 50.6 L19.8 51.8 L22.5 52.6 L28.4 53.9 L31.8 54.4 L36.6 54.6 L36.8 54.7 L42.6 54.7 L42.7 54.6 L48.3 54.4 L54.8 53.6 Z M-1.8 -21.8 L-5.0 -21.3 L-8.5 -20.1 L-12.1 -18.2 L-14.6 -16.2 L-16.1 -14.7 L-17.6 -12.9 L-18.9 -10.9 L-20.6 -7.2 L-21.1 -5.9 L-21.7 -2.9 L-21.8 1.2 L-21.0 5.5 L-19.8 8.8 L-18.7 10.9 L-17.6 12.6 L-16.0 14.7 L-14.3 16.4 L-12.5 17.8 L-10.9 18.9 L-7.4 20.6 L-5.7 21.2 L-2.9 21.8 L-1.0 22.1 L1.3 22.1 L3.2 21.8 L6.1 21.2 L8.6 20.2 L10.8 19.1 L13.5 17.3 L16.4 14.4 L17.5 13.0 L19.2 10.2 L20.9 6.2 L21.6 2.6 L21.7 -2.2 L21.3 -5.1 L20.6 -7.4 L19.0 -10.9 L16.9 -14.1 L13.9 -17.0 L12.2 -18.3 L9.9 -19.6 L6.1 -21.1 L1.8 -21.8 Z M2.5 -78.1 L2.5 -25.8 L6.7 -25.1 L9.3 -24.2 L12.1 -22.9 L15.0 -21.1 L17.2 -19.4 L20.1 -16.3 L21.7 -14.2 L23.8 -10.5 L24.9 -7.7 L25.6 -4.6 L25.9 -1.6 L25.9 1.0 L25.5 4.4 L25.0 6.6 L23.5 10.6 L21.9 13.3 L61.8 49.4 L62.5 49.9 L62.7 49.9 L63.9 43.4 L64.5 37.5 L64.6 34.2 L64.8 34.1 L64.8 30.8 L64.9 30.7 L64.8 26.5 L64.6 26.4 L64.6 25.0 L64.3 21.8 L63.2 15.9 L61.7 10.7 L60.2 6.9 L57.7 2.3 L55.0 -1.5 L51.6 -5.3 L48.5 -7.9 L44.9 -10.5 L40.2 -13.1 L35.1 -15.1 L32.6 -15.9 L31.0 -16.2 L30.7 -16.4 L32.0 -20.2 L33.1 -24.8 L33.6 -29.0 L33.6 -33.7 L33.2 -37.5 L32.4 -41.1 L31.1 -45.2 L29.8 -48.3 L27.7 -52.5 L25.5 -56.0 L21.4 -61.3 L18.2 -65.0 L13.4 -69.7 L11.6 -71.4 L6.4 -75.5 Z M-1.6 -78.3 L-5.5 -75.6 L-10.5 -71.6 L-14.3 -68.2 L-19.0 -63.5 L-22.7 -59.1 L-25.2 -55.7 L-27.8 -51.5 L-29.6 -47.9 L-31.1 -44.2 L-32.5 -39.7 L-33.2 -36.0 L-33.3 -33.4 L-33.4 -33.3 L-33.3 -28.8 L-32.9 -25.7 L-31.8 -21.2 L-30.3 -16.8 L-33.3 -15.9 L-36.0 -14.9 L-41.8 -12.2 L-46.7 -9.2 L-49.4 -7.1 L-52.6 -4.1 L-55.1 -1.3 L-57.7 2.4 L-58.7 4.0 L-60.5 7.7 L-62.4 12.6 L-63.6 17.1 L-64.3 21.6 L-64.6 24.9 L-64.6 26.5 L-64.8 26.6 L-64.8 33.8 L-64.6 33.9 L-64.5 37.3 L-63.7 44.2 L-62.6 49.5 L-21.6 13.7 L-22.5 12.3 L-24.2 8.6 L-25.2 5.6 L-25.8 2.2 L-25.9 -1.9 L-25.7 -4.0 L-25.0 -7.5 L-23.9 -10.5 L-22.5 -13.2 L-19.9 -16.6 L-17.4 -19.1 L-14.2 -21.6 L-11.6 -23.1 L-8.5 -24.4 L-5.1 -25.4 L-1.8 -25.8 Z" />
        </g>
        <path d="M80 22 L136 42 V92 C136 128 112 150 80 166 C48 150 24 128 24 92 V42 Z" fill="url(#gM11)" stroke="#0A1F4F" strokeWidth="5" strokeLinejoin="round" />
        <path d="M80 22 L136 42 V92 C136 128 112 150 80 166 C48 150 24 128 24 92 V42 Z" fill="url(#shM11)" />
        <path d="M80 31 L127 48 V92 C127 122 107 141 80 155 C53 141 33 122 33 92 V48 Z" fill="none" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="3" strokeLinejoin="round" />
        <rect x="42" y="56" width="76" height="34" rx="17" fill="#0B1030" stroke="#0A1F4F" strokeWidth="3" />
        <g className="dk-blink" filter="url(#eye11)" fill="#00E5FF">
          <ellipse cx="66" cy="71" rx="8" ry="9.5" />
          <ellipse cx="98" cy="71" rx="8" ry="9.5" />
        </g>
        <g className="dk-look" fill="#0B1030">
          <circle cx="69" cy="67" r="3" />
          <circle cx="101" cy="67" r="3" />
        </g>
        <path d="M72 100 H88" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="80" cy="128" r="16" fill="#FFFFFF" stroke="#0A1F4F" strokeWidth="4.5" />
        <text x="80" y="136.5" textAnchor="middle" fontFamily="Audiowide,'Barlow Semi Condensed',sans-serif" fontSize="24" fill="#0C51A3">
          S
        </text>
        <ellipse cx="124" cy="108" rx="8" ry="14" transform="rotate(60 124 108)" fill="#0C51A3" stroke="#0A1F4F" strokeWidth="5" />
        <g className="dk-float">
          <rect x="122" y="-12" width="32" height="26" rx="10" fill="#FFFFFF" stroke="#0A1F4F" strokeWidth="3" />
          <path d="M128 12 L124 22 L136 13 Z" fill="#FFFFFF" stroke="#0A1F4F" strokeWidth="3" strokeLinejoin="round" />
          <rect x="126" y="7" width="14" height="6" fill="#FFFFFF" />
          <text x="138" y="7" textAnchor="middle" fontFamily="Audiowide,'Barlow Semi Condensed',sans-serif" fontSize="17" fill="#662D91">
            ?
          </text>
        </g>
      </g>
    </svg>
  );
}
