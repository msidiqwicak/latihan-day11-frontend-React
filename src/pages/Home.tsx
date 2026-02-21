import React from 'react'
import HeroSection from '../components/HeroSection'
import AboutSection from '../components/AboutSection'
import ServiceSkill from '../components/ServiceSkill'
import Portofolio from '../components/Portofolio'
export default function Home() {
  return (
    <div>
        <HeroSection />
        <AboutSection />
        <ServiceSkill />
        <Portofolio />
    </div>
  )
}
