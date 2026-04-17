import React from 'react'
import { Link } from 'react-router-dom'

const HistoryBrand = () => {
  return (
    <section className="flex flex-wrap items-center justify-between px-4 sm:px-8 md:px-12 lg:px-16 py-16 md:py-20 bg-black text-white">
      {/* Left Image */}
      <div className="flex-1 min-w-[320px] text-center mb-8 lg:mb-0">
        <img 
          src="https://www.mercedes-benz.co.in/content/dam/india/passengercars/new-homepage/7798202_DefiningClass_still_KV2_300SL_Gullwing_high_RGB.jpg/1746543608983.jpg?im=Crop,rect=(0,135,1080,810);Resize=(800,600)"
          alt="Mercedes History"
          className="w-full max-w-lg mx-auto rounded-lg shadow-lg"
        />
      </div>

      {/* Right Text */}
      <div className="flex-1 min-w-[320px] max-w-full lg:max-w-[50%] pl-0 lg:pl-10">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-light mb-6">
          History and brand world.
        </h1>
        <p className="text-mercedes-light-gray leading-relaxed text-sm md:text-base mb-8">
          The Mercedes star is more than just a logo. Mercedes-Benz stands for exciting experiences based on timeless design, cutting-edge technology and attention to detail.
        </p>
        <Link to="/history" className="bg-mercedes-blue text-white px-6 md:px-7 py-3 rounded font-bold transition-all duration-300 hover:bg-mercedes-blue-hover">
          Learn more
        </Link>
      </div>
    </section>
  )
}

export default HistoryBrand