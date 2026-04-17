import React from 'react'

const SedanSubNav = () => {
  return (
    <nav className="flex justify-center gap-4 sm:gap-8 md:gap-12 lg:gap-16 xl:gap-20 bg-black py-3 sm:py-4 sticky top-[70px] z-40 border-b border-mercedes-border flex-wrap">
      {['All', 'Hatchbacks', 'Sedans', 'SUVs', 'Coupes', 'EQ Models'].map((item, index) => (
        <a 
          key={index}
          href="#"
          className={`text-mercedes-light-gray text-xs sm:text-sm uppercase tracking-wide transition-colors duration-300 hover:text-white relative ${item === 'Sedans' ? 'text-white after:content-[""] after:absolute after:left-0 after:bottom-[-6px] after:w-full after:h-0.5 after:bg-mercedes-blue' : ''}`}
        >
          {item}
        </a>
      ))}
    </nav>
  )
}

export default SedanSubNav