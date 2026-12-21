import Link from 'next/link'
import { cn } from '@/lib/utils'

/** Holt & Co. wordmark. The ampersand is italic, and joins the two names. */
export function HoltMark({
  className,
  size = 'md',
  onNavigate,
}: {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  onNavigate?: () => void
}) {
  const scale =
    size === 'lg'
      ? 'text-[42px] leading-none md:text-[56px]'
      : size === 'sm'
        ? 'text-[18px] leading-none'
        : 'text-[22px] leading-none'

  return (
    <Link
      href="/"
      aria-label="Holt and Co. home"
      onClick={() => onNavigate?.()}
      className={cn('holt-mark inline-flex shrink-0 items-baseline', scale, className)}
    >
      <span>Holt</span>
      <span className="holt-mark-amp">&</span>
      <span>Co.</span>
    </Link>
  )
}
