import { Sparkle } from 'lucide-react'

/* A tilted yellow ribbon of course topics that scrolls forever. */
export function Marquee({ items }: { items: string[] }) {
  const row = (hidden?: boolean) => (
    <ul className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-8 font-display text-[22px] font-extrabold whitespace-nowrap text-night sm:text-[26px]">
          {t}
          <Sparkle className="size-5 fill-pink text-pink" aria-hidden />
        </li>
      ))}
    </ul>
  )
  return (
    <div className="relative -rotate-[1.5deg] overflow-hidden border-y-4 border-night bg-yellow py-3">
      <div className="flex w-max animate-marquee">
        {row()}
        {row(true)}
      </div>
    </div>
  )
}
