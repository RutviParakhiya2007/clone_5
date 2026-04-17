import React from 'react'

const Hero = () => {
  return (
    <section 
      className="h-screen bg-cover bg-center flex items-center relative mt-[70px]"
      style={{ backgroundImage: "url('https://www.mercedes-benz.co.in/content/dam/hq/passengercars/brand/about-us/mercedes-benz-history-brand-star.jpeg/1740017443534.jpg?im=Crop,rect=(281,0,3038,1350);Resize=(2730,1213)')" }}
    >
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 max-w-4xl px-4 sm:px-8 md:px-12 lg:px-20 text-white text-center w-full animate-fade-up">
        <p className="uppercase text-sm sm:text-base md:text-lg font-light mb-2 md:mb-3">The Core of Our DNA</p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-4 md:mb-5">The Best or Nothing.</h1>
        <p className="text-sm sm:text-base md:text-lg mb-6 md:mb-8 max-w-2xl mx-auto">Our commitment to excellence drives every vehicle we engineer and every detail we craft. Welcome to the Mercedes-Benz World.</p>
        <a href="#philosophy" className="inline-block bg-transparent border-2 border-white text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded font-semibold uppercase transition-all duration-300 hover:bg-white hover:text-mercedes-black">Explore Our Legacy</a>
      </div>
    </section>
  )
}

export default Hero