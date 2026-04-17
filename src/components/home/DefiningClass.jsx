import React from 'react'
import { Link } from 'react-router-dom'

const DefiningClass = () => {
  return (
    <section className="flex flex-wrap items-center justify-between px-4 sm:px-8 md:px-12 lg:px-16 py-16 md:py-20 bg-black text-white">
      {/* Left Text */}
      <div className="flex-1 min-w-[320px] max-w-full lg:max-w-[50%] pr-0 lg:pr-10 mb-8 lg:mb-0">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-light mb-6">
          DEFINING CLASS <span className="font-light">since 1886.</span>
        </h1>
        <p className="text-mercedes-light-gray leading-relaxed text-sm md:text-base mb-8">
          A lot has changed since the invention of the automobile in 1886. With each decade, we have been able to further develop the technology that began with us – and still do today. This is how a car became more than a car.
        </p>
        <Link to="/history" className="bg-mercedes-blue text-white px-6 md:px-7 py-3 rounded font-bold transition-all duration-300 hover:bg-mercedes-blue-hover">
          Learn more
        </Link>
      </div>

      {/* Right Video */}
      <div className="flex-1 min-w-[320px] text-center">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          poster="https://www.mercedes-benz.co.in/content/dam/india/passengercars/hp/MB_Web-Adapts_GLC.jpg"
          className="w-full max-w-lg mx-auto rounded-lg shadow-lg opacity-0 animate-scale"
        >
          <source 
            src="https://www.mercedes-benz.co.in/content/dam/hq/passengercars/mb-oc/liI-tvc-30s-eqs-wodp-wsf-weotr-16-9-vo-en-hqmaster-l-ending-h264-1-1.mp4" 
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
      </div>
    </section>
  )
}

export default DefiningClass