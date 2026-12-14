import { Wallet } from 'lucide-react'
import { LayoutGroup, motion } from 'motion/react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router'

import { MENU, NAV } from '../content'
import { cx } from '../lib/cx'
import { TAB_DOODLES } from './Doodles'
import { balanceOf } from '../skillswap/engine'
import { useStore } from '../skillswap/store'
import { Logo } from './Logo'
import { Modal } from './Modal'
import { Squiggle } from './Scribble'
import { MemberAvatar } from './OfferCard'

const isActive = (to: string, pathname: string) => pathname === to || pathname.startsWith(to + '/')

export function MemberSelect({ id = 'demo-member', showLabel = true, className }: { id?: string; showLabel?: boolean; className?: string }) {
  const { state, me, setMember } = useStore()
  return (
    <div className={cx('flex items-center gap-2', className)}>
      <label htmlFor={id} className={cx('font-mono text-[12.5px] font-bold text-faint', !showLabel && 'sr-only')}>
        {MENU.member}
      </label>
      <select
        id={id}
        value={me.id}
        onChange={(e) => setMember(e.target.value)}
        className="h-11 max-w-[200px] rounded-[12px] border-2 border-line-strong bg-night-2 px-2 font-display text-[15px] font-extrabold text-paper hover:border-yellow focus:border-cyan focus:outline-none"
      >
        {state.members.map((m) => (
          <option key={m.id} value={m.id}>
            {m.name}
          </option>
        ))}
      </select>
    </div>
  )
}

/* The doodle for a tab, coloured for the mobile menu (yellow fill) state. */
function DoodleForTab({ item, active, className }: { item: (typeof NAV)[number]; active: boolean; className?: string }) {
  const Doodle = TAB_DOODLES[item.key]
  return <Doodle className={cx(className, active ? 'text-night' : 'text-yellow')} />
}

/* The active tab is one yellow shape that slides between tabs. */
function DesktopTab({ item, pathname }: { item: (typeof NAV)[number]; pathname: string }) {
  const active = isActive(item.to, pathname)
  const Doodle = TAB_DOODLES[item.key]
  return (
    <li className="relative">
      <Link
        to={item.to}
        aria-current={active ? 'page' : undefined}
        className={cx(
          'group relative inline-flex min-h-11 items-center gap-2 rounded-[12px] px-3 font-display text-[16px] font-extrabold transition-[color,transform] duration-200 ease-[var(--ease-out)] hover:-translate-y-0.5',
          active ? 'text-yellow' : 'text-paper hover:text-yellow',
        )}
      >
        {active && (
          <motion.span
            layoutId="nav-tab"
            className="absolute inset-0 rounded-[12px] bg-night-2 ring-2 ring-yellow/35"
            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            aria-hidden
          />
        )}
        {!active && (
          <span
            aria-hidden
            className="absolute inset-0 scale-90 rounded-[12px] bg-cyan/14 opacity-0 transition-[opacity,transform] duration-200 ease-[var(--ease-spring)] group-hover:scale-100 group-hover:opacity-100"
          />
        )}
        <Doodle
          className={cx(
            'relative size-5 shrink-0 group-hover:animate-wiggle',
            active ? 'rotate-[-4deg] text-yellow' : 'text-cyan',
          )}
        />
        <span className="relative">{item.label}</span>
        <Squiggle className="pointer-events-none absolute inset-x-2 -bottom-0.5 h-1.5 text-pink opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
      </Link>
    </li>
  )
}

export function Nav() {
  const { state, me } = useStore()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const balance = balanceOf(state, me.id)

  return (
    <header className="relative z-40">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 pt-6 sm:px-8 lg:px-12 xl:px-[120px] xl:pt-9">
        <Logo />
        <nav aria-label={MENU.label} className="order-3 hidden w-full lg:order-2 lg:block lg:w-auto">
          <LayoutGroup id="nav">
            <ul className="flex items-center gap-1">
              {NAV.map((item) => (
                <DesktopTab key={item.key} item={item} pathname={pathname} />
              ))}
            </ul>
          </LayoutGroup>
        </nav>
        <div className="order-2 flex items-center gap-2 lg:order-3">
          <Link
            to="/wallet"
            className="inline-flex h-11 items-center gap-2 rounded-[12px] border-2 border-yellow px-3 font-mono text-[13.5px] font-bold text-yellow hover:bg-yellow/10"
            aria-label={`Wallet, ${balance} credits`}
          >
            <Wallet className="size-4" aria-hidden />
            {balance}
          </Link>
          <MemberSelect className="hidden sm:flex" showLabel={false} />
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex h-11 items-center rounded-[12px] border-2 border-line-strong px-3 font-display text-[15px] font-extrabold text-paper hover:border-yellow hover:text-yellow lg:hidden"
            aria-expanded={open}
          >
            <span className="sm:hidden">{me.name.split(' ')[0]}</span>
            <span className="hidden sm:inline">Menu</span>
          </button>
        </div>
      </div>
      <Modal open={open} onClose={() => setOpen(false)} title="Menu">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3 rounded-[16px] border-2 border-line bg-night-2 p-3">
            <MemberAvatar member={me} />
            <div>
              <p className="font-mono text-[12px] text-faint uppercase">{MENU.member}</p>
              <p className="font-display text-[18px] font-extrabold text-paper">{me.name}</p>
              <p className="font-mono text-[13px] text-cyan">{balance} credits</p>
            </div>
          </div>
          <MemberSelect id="demo-member-drawer" />
          <ul className="flex flex-col gap-1">
            {NAV.map((item, i) => (
              <motion.li key={item.key} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i + 0.05, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
                <Link
                  to={item.to}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.to, pathname) ? 'page' : undefined}
                  className={cx(
                    'group flex min-h-13 items-center gap-3 rounded-[14px] px-4 font-display text-[18px] font-extrabold transition-colors',
                    isActive(item.to, pathname) ? 'bg-yellow text-night' : 'text-paper hover:bg-night-2',
                  )}
                >
                  <DoodleForTab item={item} active={isActive(item.to, pathname)} className="size-6 shrink-0 group-hover:animate-wiggle" />
                  {item.label}
                </Link>
              </motion.li>
            ))}
          </ul>
          <p className="font-hand text-[18px] text-cyan">No sign-in. Switch members any time.</p>
        </div>
      </Modal>
    </header>
  )
}
