'use client'

import dynamic from 'next/dynamic'

const HazelWordleHome = dynamic(() => import('./hazel-wordle-wrapper'), { ssr: false })

export default function HazelWordleClient() {
  return <HazelWordleHome />
}
