'use client'

import type { Platform } from '@/types'
import { cn } from '@/lib/utils'

const PLATFORM_CONFIG: Record<Platform, { label: string; className: string }> = {
  x: { label: 'X', className: 'bg-gray-800 text-white' },
  instagram: { label: 'IG', className: 'bg-pink-600 text-white' },
  tiktok: { label: 'TT', className: 'bg-gray-900 text-white' },
  youtube: { label: 'YT', className: 'bg-red-600 text-white' },
  web: { label: 'Web', className: 'bg-blue-600 text-white' },
  all: { label: 'ALL', className: 'bg-indigo-600 text-white' },
}

export function PlatformBadge({ platform, size = 'sm' }: { platform: Platform; size?: 'sm' | 'md' }) {
  const config = PLATFORM_CONFIG[platform]
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center rounded font-bold',
        config.className,
        size === 'sm' ? 'px-1.5 py-0.5 text-[10px]' : 'px-2 py-1 text-xs'
      )}
    >
      {config.label}
    </span>
  )
}
