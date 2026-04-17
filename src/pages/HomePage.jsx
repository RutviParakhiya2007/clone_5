import React from 'react'
import Hero from '../components/home/Hero'
import Philosophy from '../components/home/Philosophy'
import Milestones from '../components/home/Milestones'
import SubBrands from '../components/home/SubBrands'
import Models from '../components/home/Models'
import ServiceAccessories from '../components/home/ServiceAccessories'
import DefiningClass from '../components/home/DefiningClass'
import HistoryBrand from '../components/home/HistoryBrand'
import QuickLinks from '../components/home/QuickLinks'

const HomePage = () => {
  return (
    <>
      <Hero />
      <Philosophy />
      <Milestones />
      <SubBrands />
      <Models />
      <ServiceAccessories />
      <DefiningClass />
      <HistoryBrand />
      <QuickLinks />
    </>
  )
}

export default HomePage