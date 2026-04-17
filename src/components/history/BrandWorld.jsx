import React from 'react'

const BrandWorld = () => {
  return (
    <section className="py-16 md:py-20 px-4 sm:px-8 md:px-12 lg:px-16 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">The Mercedes Star</h2>
          <p className="text-mercedes-gray mb-4 leading-relaxed">
            The three-pointed star represents Daimler's ambition of universal motorization — "on land, on water and in the air." It's a symbol of quality, safety, and innovation that's recognized worldwide.
          </p>
          <p className="text-mercedes-gray mb-4 leading-relaxed">
            Today, the brand encompasses not just vehicles, but a complete ecosystem of mobility solutions, from luxury sedans to electric SUVs, from performance AMG to ultra-luxurious Maybach.
          </p>
          <p className="text-mercedes-gray leading-relaxed">
            Each vehicle carries forward the legacy of its inventors while embracing the technologies of tomorrow.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img src="https://www.mercedes-benz.co.in/content/dam/hq/passengercars/brand/about-us/mercedes-benz-museum-classic-vehicles-2.jpg/1740017443534.jpg?im=Crop,rect=(281,0,3038,1350);Resize=(2730,1213)" alt="Classic Mercedes" className="w-full rounded-lg" />
          <img src="https://www.mercedes-benz.co.in/content/dam/hq/passengercars/brand/about-us/mercedes-benz-museum-classic-vehicles-3.jpg/1740017443534.jpg?im=Crop,rect=(281,0,3038,1350);Resize=(2730,1213)" alt="Classic Mercedes" className="w-full rounded-lg mt-8" />
        </div>
      </div>
    </section>
  )
}

export default BrandWorld