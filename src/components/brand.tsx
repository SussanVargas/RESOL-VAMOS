export function Brand({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return <span className={`brand-lockup${light ? " brand-lockup-light" : ""}${compact ? " brand-lockup-compact" : ""}`}>
    <svg className="brand-symbol" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect width="48" height="48" rx="13" fill="#1F3D60" />
      <path d="M11 14.5C11 12.57 12.57 11 14.5 11H33.5C35.43 11 37 12.57 37 14.5V29.5C37 31.43 35.43 33 33.5 33H21L14 38V33.05C12.29 32.8 11 31.33 11 29.5V14.5Z" fill="white" />
      <path d="M18 23.4L22.3 27.4L30.7 18.9" stroke="#F3B52B" strokeWidth="3.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <span className="brand-name"><strong>RESOL<span>-VAMOS</span></strong>{!compact && <small>MESA DE AYUDA ERP</small>}</span>
  </span>;
}
