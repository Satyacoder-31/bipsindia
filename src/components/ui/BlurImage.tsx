import { useState } from 'react'
import { cn } from '@/lib/utils'

interface BlurImageProps {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  priority?: boolean
}

export function BlurImage({
  src,
  alt,
  className,
  imgClassName,
  priority = false,
}: BlurImageProps) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className={cn('relative overflow-hidden bg-[#EFE7DB]', className)}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        onLoad={() => setLoaded(true)}
        className={cn(
          'w-full h-full object-cover transition-all duration-700 ease-out',
          loaded ? 'blur-0 scale-100 opacity-100' : 'blur-md scale-105 opacity-80',
          imgClassName,
        )}
      />
    </div>
  )
}
