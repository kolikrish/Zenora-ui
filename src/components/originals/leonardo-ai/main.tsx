"use client";

import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HeroTunnel } from './HeroTunnel'

gsap.registerPlugin(ScrollTrigger)

export function LeonardoHeroDemo() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(updateLenis)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    }
  }, [])

  return (
    <main>
      <HeroTunnel />
    </main>
  )
}

export default LeonardoHeroDemo

