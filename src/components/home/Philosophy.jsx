import React from 'react'
import { Link } from 'react-router-dom'

const Philosophy = () => {
  return (
    <section id="philosophy" className="py-16 md:py-20 px-4 sm:px-8 md:px-12 lg:px-16 max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 lg:gap-12">
      <div className="flex-1">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-5">Defining Luxury, Setting the Standard.</h2>
        <p className="text-mercedes-gray mb-4 leading-relaxed text-sm sm:text-base">
          Since 1886, Mercedes-Benz has been synonymous with visionary technology and incomparable comfort. We don't just follow automotive trends; we invent them. The three-pointed star represents not only the conquest of land, sea, and air but our enduring commitment to mobility.
        </p>
        <p className="text-mercedes-gray mb-4 leading-relaxed text-sm sm:text-base">
          Our journey began with Karl Benz's Patent Motorwagen, the world's first automobile. That same pioneering spirit lives on in every car we produce today, from the quiet power of our EQ electric vehicles to the raw, exhilarating performance of AMG.
        </p>
        <Link to="#" className="accent-link">Discover Our History</Link>
      </div>
      <div className="flex-1 lg:order-first">
        <img 
          src="https://www.mercedes-benz.co.in/content/dam/india/passengercars/new-homepage/7798202_DefiningClass_still_KV2_300SL_Gullwing_high_RGB.jpg/1746543608983.jpg?im=Crop,rect=(0,135,1080,810);Resize=(800,600)" 
          alt="Classic 300SL Gullwing"
          className="w-full h-auto rounded-lg"
        />
      </div>
    </section>
  )
}

export default Philosophy