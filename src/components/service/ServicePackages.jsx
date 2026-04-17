import React from 'react'
import { Link } from 'react-router-dom'

const ServicePackages = () => {
  const packages = [
    {
      name: 'Basic Service Package',
      price: '₹9,999',
      features: ['Oil Change', 'Filter Replacement', 'Basic Inspection', 'Software Update'],
      duration: '6 months'
    },
    {
      name: 'Premium Service Package',
      price: '₹24,999',
      features: ['Full Service', 'Brake Inspection', 'Battery Check', 'AC Service', 'Wheel Alignment', 'Comprehensive Report'],
      duration: '12 months',
      popular: true
    },
    {
      name: 'Comprehensive Package',
      price: '₹39,999',
      features: ['All Premium Features', 'Engine Diagnostic', 'Transmission Service', 'Coolant Flush', 'Brake Pad Replacement', 'Extended Warranty'],
      duration: '24 months'
    }
  ]

  return (
    <section className="py-16 md:py-20 px-4 sm:px-8 md:px-12 lg:px-16 bg-black text-white">
      <h2 className="section-title">Service Packages</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
        {packages.map((pkg, index) => (
          <div 
            key={index}
            className={`bg-mercedes-card p-6 rounded-xl card-hover relative ${pkg.popular ? 'border-2 border-mercedes-blue' : ''}`}
          >
            {pkg.popular && (
              <span className="absolute top-4 right-4 bg-mercedes-blue text-white text-xs px-3 py-1 rounded-full">Most Popular</span>
            )}
            <h3 className="text-xl font-bold mb-2">{pkg.name}</h3>
            <p className="text-mercedes-blue text-3xl font-bold mb-4">{pkg.price}</p>
            <p className="text-mercedes-light-gray text-sm mb-4">Valid for {pkg.duration}</p>
            <ul className="space-y-2 mb-6">
              {pkg.features.map((feature, idx) => (
                <li key={idx} className="text-mercedes-light-gray text-sm flex items-center gap-2">
                  <span className="text-mercedes-blue">✓</span> {feature}
                </li>
              ))}
            </ul>
            <Link to="#" className="block w-full text-center bg-mercedes-blue text-white py-2 rounded font-semibold transition-all duration-300 hover:bg-mercedes-blue-hover">
              Book Now
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ServicePackages