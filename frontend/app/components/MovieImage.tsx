'use client'

import { useState } from 'react'

interface MovieImageProps {
  src: string
  alt: string
  className?: string
  fallbackClassName?: string
}

export default function MovieImage({ 
  src, 
  alt, 
  className = 'w-full h-full object-cover',
  fallbackClassName = 'bg-gradient-to-br from-purple-600 to-blue-600'
}: MovieImageProps) {
  const [hasError, setHasError] = useState(false)

  if (hasError) {
    return (
      <div className={`w-full h-full ${fallbackClassName} flex items-center justify-center`}>
        <span className="text-6xl">🎬</span>
      </div>
    )
  }

  return (
    <img 
      src={src} 
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
    />
  )
}

