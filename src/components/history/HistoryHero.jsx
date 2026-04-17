import React from 'react'

const HistoryHero = () => {
  return (
    <section className="h-screen bg-cover bg-center flex items-center relative mt-[70px]" style={{ backgroundImage: "url('https://www.mercedes-benz.co.in/content/dam/hq/passengercars/brand/about-us/mercedes-benz-history-brand-star.jpeg/1740017443534.jpg?im=Crop,rect=(281,0,3038,1350);Resize=(2730,1213)')" }}>
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent"></div>
      <div className="relative z-10 max-w-3xl px-4 sm:px-8 md:px-12 lg:px-20 text-white">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4">The Star's Journey</h1>
        <p className="text-base sm:text-lg md:text-xl text-mercedes-light-gray max-w-xl">From the first automobile to the future of mobility — discover 135+ years of innovation.</p>
      </div>
    </section>
  )
}

export default HistoryHero