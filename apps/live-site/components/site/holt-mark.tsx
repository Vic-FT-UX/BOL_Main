import Link from 'next/link'
import { cn } from '@/lib/utils'

/** Holt & Co. wordmark. The ampersand is brass, and Private betting sits with the name. */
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
      aria-label="Holt and Co. Private betting, home"
      onClick={() => onNavigate?.()}
      className={cn('holt-mark inline-flex shrink-0 flex-col items-start', className)}
    >
      <span className={cn('inline-flex items-baseline', scale)}>
        <span>Holt</span>
        <span className="holt-mark-amp">&</span>
        <span>Co.</span>
      </span>
      <span className={cn('holt-mark-line', size === 'lg' && 'holt-mark-line-lg')}>Private betting</span>
    </Link>
  )
}
