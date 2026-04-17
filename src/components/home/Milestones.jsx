import React from 'react'

const Milestones = () => {
  const milestones = [
    { year: '1886', description: 'Karl Benz patents the first automobile, laying the foundation for modern transport.' },
    { year: '1901', description: 'The Mercedes 35 HP is launched, establishing the modern car design concept.' },
    { year: '1954', description: 'The iconic 300 SL "Gullwing" is introduced, blending performance and art.' },
    { year: '2020', description: 'Launch of the EQ sub-brand, committing the company to an electric future.' },
  ]

  return (
    <section className="bg-gray-100 py-16 md:py-20 px-4 sm:px-8 md:px-12 lg:px-16 text-center">
      <h2 className="section-title text-black">Pioneering Moments in Mobility</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-7xl mx-auto">
        {milestones.map((item, index) => (
          <div 
            key={index}
            className="bg-white p-6 md:p-8 border-t-4 border-black text-left card-hover animate-fade-in opacity-0"
            style={{ animationDelay: `${index * 200}ms` }}
          >
            <h3 className="text-mercedes-blue text-2xl md:text-3xl font-bold mb-2">{item.year}</h3>
            <p className="text-mercedes-gray text-sm md:text-base">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Milestones