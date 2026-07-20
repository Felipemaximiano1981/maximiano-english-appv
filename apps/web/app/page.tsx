import Hero from '@/components/sections/Hero'
import Features from '@/components/sections/Features'
import CoursesCatalog from '@/components/sections/CoursesCatalog'
import Testimonials from '@/components/sections/Testimonials'
import Pricing from '@/components/sections/Pricing'
import CTA from '@/components/sections/CTA'

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <CoursesCatalog />
      <Testimonials />
      <Pricing />
      <CTA />
    </>
  )
}
