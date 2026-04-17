import React from 'react'

const Timeline = () => {
  const timelineEvents = [
    { year: '1886', event: 'Karl Benz patents the first automobile — the Benz Patent-Motorwagen.' },
    { year: '1901', event: 'The Mercedes 35 HP sets new standards and defines the modern car.' },
    { year: '1926', event: 'Daimler-Motoren-Gesellschaft and Benz & Cie. merge to form Daimler-Benz AG.' },
    { year: '1936', event: 'The 260 D becomes the world\'s first production diesel passenger car.' },
    { year: '1954', event: 'The iconic 300 SL "Gullwing" with its distinctive doors debuts.' },
    { year: '1978', event: 'Mercedes introduces the world\'s first Anti-lock Braking System (ABS).' },
    { year: '1998', event: 'Acquisition of Chrysler forms DaimlerChrysler AG (later separated).' },
    { year: '2019', event: 'Launch of the EQC — the first all-electric Mercedes-EQ model.' },
  ]

  return (
    <section className="py-16 md:py-20 px-4 sm:px-8 md:px-12 lg:px-16 bg-gray-100">
      <div className="max-w-5xl mx-auto">
        <h2 className="section-title text-black">A Legacy of Innovation</h2>
        <div className="space-y-4">
          {timelineEvents.map((item, index) => (
            <div 
              key={index}
              className="bg-white p-5 rounded-lg shadow-md flex flex-wrap gap-4 items-center animate-fade-in opacity-0"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <span className="text-mercedes-blue text-xl sm:text-2xl font-bold w-20">{item.year}</span>
              <p className="text-mercedes-gray flex-1 text-sm sm:text-base">{item.event}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Timeline