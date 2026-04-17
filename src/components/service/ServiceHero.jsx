import React from 'react'

const ServiceHero = () => {
  return (
    <section className="h-[430px] bg-cover bg-center flex items-center justify-center text-center relative mt-[70px]" style={{ backgroundImage: "url('')" }}>
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative z-10 max-w-2xl px-4">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 text-white uppercase tracking-wide">Service and Maintenance</h1>
        <p className="text-mercedes-light-gray text-sm md:text-base mb-6 leading-relaxed">Precision. Performance. Perfection — keep your Mercedes-Benz running at its best with world-class maintenance and genuine service expertise.</p>
        <button className="bg-gradient-to-r from-gray-300 to-gray-400 text-black font-bold px-6 sm:px-8 py-2.5 sm:py-3 rounded-full transition-all duration-300 hover:bg-white hover:shadow-lg hover:shadow-gray-500/50">Book a Service</button>
      </div>
    </section>
  )
}

export default ServiceHero