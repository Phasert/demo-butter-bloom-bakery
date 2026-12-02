/** Original Butter & Bloom wordmark: a piped swirl that doubles as a blossom. */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="23" fill="#F6DDE1" />
      <path d="M14 30c0-2 1.5-3 4-3h12c2.5 0 4 1 4 3l-2.6 9.2c-.3 1-1.2 1.8-2.3 1.8H18.9c-1.1 0-2-.7-2.3-1.8Z" fill="#F1D58A" />
      <path d="M17.5 31.5 19 40M21.8 31.5l.6 8.5M26.2 31.5l-.6 8.5M30.5 31.5 29 40" stroke="#C58F55" strokeWidth="1" strokeLinecap="round" />
      <path
        d="M13.5 27.5c-.6-3.6 2.4-5.4 5.2-5.1-1-3.2 1.7-5.6 4.4-5.2.4-3 3.7-4.4 5.9-2.4 1.6 1.4 1.4 3.6.4 4.6 2.6-.2 4.9 2.1 4 4.6 2.2.6 3.2 2.4 2.6 3.5Z"
        fill="#D98998"
      />
      <path d="M18.7 22.4c2.2-.4 5 .1 6.4 1.6M23.1 17.2c1.8-.2 4.2.6 5.5 2" stroke="#F6DDE1" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <circle cx="29.4" cy="11.3" r="3.1" fill="#493126" opacity=".9" />
      <path d="M29.4 8.2c.4-1.4 1.6-2.2 2.9-2.1" stroke="#A9B89D" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="font-display text-[1.3rem] leading-none tracking-tight">
        Butter <span className="italic text-strawberry-deep">&amp;</span> Bloom
        <span className="sr-only"> Bakery</span>
      </span>
    </span>
  );
}
