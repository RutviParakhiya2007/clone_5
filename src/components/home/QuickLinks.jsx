import React from 'react'

const QuickLinks = () => {
  const links = [
    { icon: '🛒', title: 'Mercedes-Benz Store', desc: 'Discover your new Mercedes.' },
    { icon: '📍', title: 'Dealer locator', desc: 'Find a Mercedes-Benz dealer.' },
    { icon: '⚙️', title: 'Configurator', desc: 'Configure your vehicle now.' },
    { icon: '💰', title: 'Finance & Insurance', desc: 'Find the right financial product for you.' },
  ]

  return (
    <div className="bg-mercedes-card py-16 px-4 sm:px-8 flex justify-center gap-6 md:gap-8 flex-wrap text-white">
      {links.map((link, index) => (
        <div 
          key={index}
          className="bg-mercedes-dark w-[200px] sm:w-[220px] h-[200px] sm:h-[220px] rounded-xl flex flex-col items-center justify-center text-center transition-all duration-300 shadow-lg cursor-pointer hover:-translate-y-1 hover:shadow-xl hover:shadow-white/10"
        >
          <div className="text-3xl sm:text-4xl mb-3">{link.icon}</div>
          <h3 className="text-sm sm:text-base font-bold mb-1">{link.title}</h3>
          <p className="text-mercedes-light-gray text-xs sm:text-sm px-2">{link.desc}</p>
        </div>
      ))}
    </div>
  )
}

export default QuickLinks