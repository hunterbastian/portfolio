'use client'

import { useEffect, useState } from 'react'

import AsciiGrass, { type AsciiGrassVariant } from '@/components/cards/AsciiGrass'

/**
 * Preview switch while Hunter picks a variant: /?grass=field or /?grass=strip
 * (default field, ?grass=off hides it). Hardcode the winner before shipping.
 */
export default function HomeGrass() {
  const [variant, setVariant] = useState<AsciiGrassVariant | 'off' | null>(null)

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get('grass')
    setVariant(param === 'strip' || param === 'off' ? param : 'field')
  }, [])

  if (!variant || variant === 'off') return null
  return <AsciiGrass key={variant} variant={variant} />
}
