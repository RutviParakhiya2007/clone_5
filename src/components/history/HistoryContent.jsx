import React from 'react'

const HistoryContent = () => {
  return (
    <section className="py-16 md:py-20 px-4 sm:px-8 md:px-12 lg:px-16 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-12 items-center">
        <div className="flex-1">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">The Birth of an Icon</h2>
          <p className="text-mercedes-gray mb-4 leading-relaxed">
            In 1886, Karl Benz patented the Motorwagen, widely regarded as the world's first automobile. This three-wheeled vehicle wasn't just an invention; it was the beginning of a revolution that would change the world forever.
          </p>
          <p className="text-mercedes-gray mb-4 leading-relaxed">
            By 1901, the Mercedes 35 HP, designed by Wilhelm Maybach, established the modern automobile's architecture — a low center of gravity, a honeycomb radiator, and a long wheelbase. The Mercedes name was born.
          </p>
          <p className="text-mercedes-gray leading-relaxed">
            The three-pointed star, adopted in 1926, symbolizes the brand's domination of land, sea, and air — a testament to our relentless pursuit of excellence across all domains.
          </p>
        </div>
        <div className="flex-1">
          <img 
            src="https://www.mercedes-benz.co.in/content/dam/hq/passengercars/brand/about-us/mercedes-benz-museum-classic-vehicles.jpg/1740017443534.jpg?im=Crop,rect=(281,0,3038,1350);Resize=(2730,1213)" 
            alt="Mercedes Museum"
            className="w-full rounded-lg shadow-2xl"
          />
        </div>
      </div>
    </section>
  )
}

export default HistoryContent