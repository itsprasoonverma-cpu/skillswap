import { IMAGES } from '../lib/images'
import { cx } from '../lib/cx'

/* The cyan wave that the jungle stands in. Two copies side by side scroll forever. */
export function Wave({ className, color = 'var(--color-cyan)' }: { className?: string; color?: string }) {
  const d = 'M0 40 C120 0 240 0 360 30 S600 70 720 40 S960 0 1080 30 S1320 70 1440 40 L1440 120 L0 120 Z'
  return (
    <div className={cx('pointer-events-none overflow-hidden', className)} aria-hidden>
      <div className="flex h-full w-[200%] animate-wave">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-full w-1/2" fill={color}>
          <path d={d} />
        </svg>
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-full w-1/2" fill={color}>
          <path d={d} />
        </svg>
      </div>
    </div>
  )
}

/*
  Palm trees, a pink tiger and a violet flamingo, all decorative cut-outs.
  They sit at the bottom of the hero and sway, bob and wobble (motion stops
  under reduced motion).
*/
export function Jungle({ tigerLabel }: { tigerLabel: string }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-full" aria-hidden>
      <img
        src={IMAGES.palms}
        alt=""
        width={700}
        height={1300}
        className="absolute right-[-60px] bottom-[18px] h-[280px] w-auto origin-bottom animate-sway sm:right-[-70px] sm:h-[360px] lg:right-[-130px] lg:h-[min(72%,600px)]"
      />
      <img
        src={IMAGES.flamingo}
        alt=""
        width={600}
        height={1100}
        className="absolute bottom-[-110px] left-[3%] h-[200px] w-auto origin-bottom animate-wobble sm:h-[260px] lg:bottom-[-150px] lg:h-[330px]"
      />
      <div className="absolute right-[10%] bottom-[4px] w-[min(64vw,600px)] sm:right-[16%] sm:bottom-[-40px] lg:right-[17%] lg:bottom-[-56px]">
        <img src={IMAGES.tiger} alt="" width={1100} height={620} className="w-full animate-bob [animation-duration:3.4s]" title={tigerLabel} />
      </div>
      <Wave className="absolute inset-x-0 bottom-0 h-[60px] lg:h-[84px]" />
    </div>
  )
}
