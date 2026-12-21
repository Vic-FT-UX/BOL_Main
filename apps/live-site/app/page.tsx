'use client'

import { HoltHome } from '@/components/site/holt-home'
import { ShellFrame } from '@/components/site/shell-frame'

/** Club landing. Racing first, then the British tables. */
export default function Page() {
  return (
    <ShellFrame hideSeo>
      <HoltHome />
    </ShellFrame>
  )
}
