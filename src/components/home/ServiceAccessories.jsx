import React from 'react'
import { Link } from 'react-router-dom'

const ServiceAccessories = () => {
  return (
    <section className="bg-black text-white py-16 md:py-20 px-4 sm:px-8 md:px-12 lg:px-16">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-light mb-10 md:mb-12">Service and accessories.</h2>
      <div className="flex flex-wrap gap-8 justify-between">
        {/* Card 1 */}
        <div className="flex-1 min-w-[300px] max-w-full md:max-w-[48%] bg-mercedes-card rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-white/10">
          <img 
            src="https://www.mercedes-benz.co.in/content/dam/india/passengercars/maintenance/service-packages-image1.jpg/1740065262547.jpg?im=Crop,rect=(0,71,764,430);Resize=(1280,720)" 
            alt="Digital extras"
            className="w-full h-52 md:h-64 object-cover"
          />
          <div className="p-5 md:p-6">
            <h3 className="text-base md:text-lg font-semibold mb-3">Digital extras for your Mercedes-Benz</h3>
            <p className="text-mercedes-light-gray text-sm md:text-base mb-4">Simply book additional digital extras and experience your Mercedes-Benz in a new way.</p>
            <Link to="/sedan" className="inline-block bg-mercedes-blue text-white px-5 md:px-6 py-2 rounded font-medium transition-all duration-300 hover:bg-mercedes-blue-hover">Buy online now</Link>
          </div>
        </div>

        {/* Card 2 */}
        <div className="flex-1 min-w-[300px] max-w-full md:max-w-[48%] bg-mercedes-card rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-white/10">
          <img 
            src="https://www.mercedes-benz.co.in/content/dam/hq/passengercars/services/mercedes-me/imgLPtextmediammeid.jpg/1740015975368.jpg?im=Crop,rect=(0,412,1884,1060);Resize=(1280,720)" 
            alt="Maintenance and Service"
            className="w-full h-52 md:h-64 object-cover"
          />
          <div className="p-5 md:p-6">
            <h3 className="text-base md:text-lg font-semibold mb-3">Maintenance and Service</h3>
            <p className="text-mercedes-light-gray text-sm md:text-base mb-4">Enjoy Peace of Mind with Mercedes-Benz Service, Maintenance and Repair.</p>
            <Link to="/service" className="inline-block bg-mercedes-blue text-white px-5 md:px-6 py-2 rounded font-medium transition-all duration-300 hover:bg-mercedes-blue-hover">Learn more</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ServiceAccessories