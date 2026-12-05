import Link from "next/link";

/** Vector recreation of the supplied TalentSeekr mark (T + figure + violet swoosh + gold star). */
export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden>
      <path d="M8 18c0-3.3 2.7-6 6-6h24c3.3 0 6 2.7 6 6s-2.7 6-6 6H31l-7 28c-.8 3.2-4 5.2-7.2 4.4-3.2-.8-5.2-4-4.4-7.2L18 24h-4c-3.3 0-6-2.7-6-6Z" fill="#0a1038" className="dark:fill-white" />
      <path d="M33 38c6-3 12-10 15-19 2 7 0 14-5 20-3 4-8 8-14 10-3 1-5-1-4-3l8-8Z" fill="#7957d2" />
      <circle cx="46" cy="12" r="6.2" fill="#0a1038" />
      <path d="M56 2.5l1.6 4.2 4.2 1.6-4.2 1.6L56 14l-1.6-4.1-4.2-1.6 4.2-1.6L56 2.5Z" fill="#e3b94f" />
    </svg>
  );
}
export function LogoMarkLight({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden>
      <path d="M8 18c0-3.3 2.7-6 6-6h24c3.3 0 6 2.7 6 6s-2.7 6-6 6H31l-7 28c-.8 3.2-4 5.2-7.2 4.4-3.2-.8-5.2-4-4.4-7.2L18 24h-4c-3.3 0-6-2.7-6-6Z" fill="#fff" />
      <path d="M33 38c6-3 12-10 15-19 2 7 0 14-5 20-3 4-8 8-14 10-3 1-5-1-4-3l8-8Z" fill="#8f6ee6" />
      <circle cx="46" cy="12" r="6.2" fill="#fff" />
      <path d="M56 2.5l1.6 4.2 4.2 1.6-4.2 1.6L56 14l-1.6-4.1-4.2-1.6 4.2-1.6L56 2.5Z" fill="#ebd393" />
    </svg>
  );
}
export default function Logo({ light = false, href = "/" }: { light?: boolean; href?: string }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2" aria-label="TalentSeekr home">
      {light ? <LogoMarkLight /> : <LogoMark />}
      <span className={`font-display text-[22px] font-bold tracking-[-0.04em] ${light ? "text-white" : "text-navy"}`}>
        Talent<span className={light ? "text-[#a98af0]" : "text-brand"}>Seekr</span>
      </span>
    </Link>
  );
}
