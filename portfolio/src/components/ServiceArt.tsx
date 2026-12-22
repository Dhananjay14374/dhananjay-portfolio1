// Abstract, illustrative visuals for each service category (not client work).
const stroke = { stroke: "#c6a15b", strokeWidth: 1.5, fill: "none" } as const;
export default function ServiceArt({ id }: { id: string }) {
  const frame = <rect x="1" y="1" width="318" height="178" rx="4" stroke="#2f2f2f" fill="#0d0d0d" />;
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`g-${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1d1d1d" /><stop offset="1" stopColor="#0b0b0b" /></linearGradient>
        <linearGradient id="spec" x1="0" x2="1"><stop offset="0" stopColor="#c83c35" /><stop offset=".5" stopColor="#c6a15b" /><stop offset="1" stopColor="#3b6ea5" /></linearGradient>
      </defs>
      <rect width="320" height="180" fill={`url(#g-${id})`} />
      {id === "reels" && (<g>
        <rect x="124" y="12" width="72" height="156" rx="10" {...stroke} /><rect x="130" y="18" width="60" height="144" rx="6" fill="#161616" stroke="#2f2f2f" />
        <path d="M152 78v24l20-12z" fill="#c6a15b" /><rect x="136" y="150" width="48" height="2" fill="#333" /><rect x="136" y="150" width="22" height="2" fill="#c83c35" />
        <rect x="60" y="40" width="40" height="70" rx="5" stroke="#2f2f2f" fill="none" /><rect x="220" y="60" width="40" height="70" rx="5" stroke="#2f2f2f" fill="none" />
      </g>)}
      {id === "youtube" && (<g>
        {frame}<rect x="28" y="22" width="264" height="120" rx="3" fill="#141414" stroke="#2f2f2f" />
        <rect x="138" y="62" width="44" height="32" rx="9" fill="#c83c35" /><path d="M153 69v18l16-9z" fill="#fff" />
        <rect x="28" y="152" width="264" height="3" fill="#2a2a2a" /><rect x="28" y="152" width="110" height="3" fill="#c83c35" /><circle cx="138" cy="153.5" r="4.5" fill="#c6a15b" />
      </g>)}
      {id === "ads" && (<g>
        {frame}<rect x="30" y="24" width="260" height="132" rx="2" fill="none" stroke="#c6a15b" strokeDasharray="6 5" opacity=".6" />
        <path d="M160 70v40M140 90h40" stroke="#c6a15b" /><circle cx="160" cy="90" r="22" {...stroke} />
        <rect x="42" y="34" width="38" height="16" rx="2" fill="#c6a15b" /><text x="61" y="46" fontSize="10" fontFamily="Inter" fontWeight="700" textAnchor="middle" fill="#080808">AD</text>
        <rect x="224" y="128" width="56" height="14" rx="7" fill="#c83c35" />
      </g>)}
      {id === "motion" && (<g>
        {frame}<path d="M30 140C90 140 90 40 160 40S230 140 290 140" {...stroke} />
        {[[30, 140], [160, 40], [290, 140]].map(([x, y]) => <rect key={x} x={x - 6} y={y - 6} width="12" height="12" transform={`rotate(45 ${x} ${y})`} fill="#c6a15b" />)}
        <path d="M30 140L60 90M290 140L260 90" stroke="#555" /><circle cx="60" cy="90" r="3" fill="#c83c35" /><circle cx="260" cy="90" r="3" fill="#c83c35" />
        <rect x="30" y="160" width="260" height="2" fill="#2a2a2a" />
      </g>)}
      {id === "color" && (<g>
        {frame}
        {[80, 160, 240].map((x, i) => (<g key={x}><circle cx={x} cy="82" r="34" fill="#111" stroke="#2f2f2f" /><circle cx={x + (i - 1) * 8} cy={82 - (i === 1 ? 6 : -6)} r="6" fill={["#c83c35", "#c6a15b", "#3b6ea5"][i]} /></g>))}
        <rect x="30" y="134" width="260" height="14" rx="7" fill="url(#spec)" opacity=".85" />
      </g>)}
      {id === "ugc" && (<g>
        {frame}<rect x="116" y="12" width="88" height="156" rx="8" fill="#141414" stroke="#2f2f2f" />
        <circle cx="160" cy="62" r="18" fill="#222" stroke="#444" /><path d="M128 108c0-18 14-26 32-26s32 8 32 26z" fill="#222" stroke="#444" />
        <rect x="128" y="128" width="64" height="10" rx="3" fill="#c6a15b" /><rect x="138" y="143" width="44" height="8" rx="3" fill="#fff" opacity=".85" />
        <circle cx="236" cy="38" r="5" fill="#c83c35" />
      </g>)}
    </svg>
  );
}
