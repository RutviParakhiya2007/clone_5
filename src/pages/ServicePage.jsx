import React from 'react'
import ServiceHero from '../components/service/ServiceHero'
import ServiceSection from '../components/service/ServiceSection'
import ServicePackages from '../components/service/ServicePackages'

const ServicePage = () => {
  return (
    <>
      <ServiceHero />
      <ServiceSection />
      <ServicePackages />
    </>
  )
}

export default ServicePage