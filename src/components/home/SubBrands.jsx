import React from 'react'
import { Link } from 'react-router-dom'

const SubBrands = () => {
  const subBrands = [
    {
      title: 'Mercedes-AMG',
      description: 'Performance derived from motorsport. Handcrafted engines and pure adrenaline.',
      link: '#'
    },
    {
      title: 'Mercedes-Maybach',
      description: 'The ultimate expression of automotive luxury and bespoke craftsmanship.',
      link: '#'
    },
    {
      title: 'Mercedes-EQ',
      description: 'Intelligent electric mobility, defining the silent, sustainable future of driving.',
      link: '#'
    }
  ]

  return (
    <section className="bg-black text-white py-16 md:py-20 px-4 sm:px-8 md:px-12 lg:px-16 text-center">
      <h2 className="section-title text-white">The Diversity of the Star</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
        {subBrands.map((brand, index) => (
          <div 
            key={index}
            className="bg-mercedes-card p-6 md:p-8 rounded text-left card-hover animate-fade-in opacity-0"
            style={{ animationDelay: `${index * 200}ms` }}
          >
            <h3 className="text-white text-xl md:text-2xl font-bold mb-3">{brand.title}</h3>
            <p className="text-mercedes-light-gray text-sm md:text-base mb-4">{brand.description}</p>
            <Link to={brand.link} className="text-mercedes-blue hover:text-mercedes-blue-hover transition-colors font-semibold">Explore {brand.title.split('-')[1]} →</Link>
          </div>
        ))}
      </div>
    </section>
  )
}

export default SubBrands