import React from 'react'
import { Link } from 'react-router-dom'

const ServiceSection = () => {
  const sections = [
    {
      title: 'Genuine Mercedes-Benz Service',
      desc: 'Only Mercedes-Benz Service Centers provide the precision and care your car deserves. With genuine parts, certified technicians, and advanced diagnostics, every drive feels brand new.',
      image: 'https://www.mercedes-benz.co.in/content/dam/india/passengercars/maintenance/maintenance-services.jpg/1740065269592.jpg?im=Crop,rect=(1456,0,8736,8736);Resize=(1680,1680)',
      link: '#',
      btnText: 'Explore More',
      reverse: false
    },
    {
      title: 'Tailored Maintenance Packages',
      desc: 'Choose flexible maintenance plans that suit your driving needs. Keep your Mercedes performing at its peak while enjoying complete peace of mind and transparent pricing.',
      image: 'https://www.mercedes-benz.co.in/content/dam/india/passengercars/maintenance/regular-checkup-1.jpg/1740065262724.jpg?im=Crop,rect=(0,0,1680,1680);Resize=(1680,1680)',
      link: '#',
      btnText: 'View Packages',
      reverse: true
    },
    {
      title: 'Certified Expertise You Can Trust',
      desc: 'Our technicians undergo constant training and certification to maintain your Mercedes-Benz using the latest diagnostic tools and genuine components.',
      image: 'https://www.mercedes-benz.co.in/content/dam/india/passengercars/maintenance/service-packages-image1.jpg/1740065262547.jpg?im=Crop,rect=(0,71,764,430);Resize=(1280,720)',
      link: '#',
      btnText: 'Find a Workshop',
      reverse: false
    }
  ]

  return (
    <>
      {sections.map((section, index) => (
        <section 
          key={index}
          className={`flex flex-col ${section.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center justify-between px-4 sm:px-8 md:px-12 lg:px-16 py-16 md:py-20 border-b border-mercedes-border bg-black`}
        >
          <div className="w-full lg:w-[47%] mb-8 lg:mb-0">
            <img 
              src={section.image}
              alt={section.title}
              className="w-full rounded-lg shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-white/10"
            />
          </div>
          <div className="w-full lg:w-[47%]">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 text-mercedes-light-gray">{section.title}</h2>
            <p className="text-mercedes-light-gray text-sm md:text-base leading-relaxed mb-6">{section.desc}</p>
            <Link to={section.link} className="inline-block bg-gradient-to-r from-gray-300 to-gray-400 text-black px-5 sm:px-7 py-2.5 rounded-full font-bold transition-all duration-300 hover:bg-white hover:shadow-lg">{section.btnText}</Link>
          </div>
        </section>
      ))}
    </>
  )
}

export default ServiceSection