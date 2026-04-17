import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    }, { threshold: 0.2 })

    document.querySelectorAll('.footer-col').forEach(col => {
      observer.observe(col)
    })

    return () => observer.disconnect()
  }, [])

  const footerColumns = [
    {
      title: 'Popular Models',
      links: ['Electric Cars', 'SUV', 'Cabriolets & Roadsters', 'Coupé', 'Plug-in Hybrid']
    },
    {
      title: 'Buy a Vehicle',
      links: ['Find a new car', 'Configure your car', 'All brochures', 'Model overview', 'Corporate Program']
    },
    {
      title: 'Shopping Guide',
      links: ['Book a test drive', 'Nearest Showroom', 'Finance', 'Mercedes-Benz Collection']
    },
    {
      title: 'Owners',
      links: ['Book a service appointment', 'Owner\'s Manuals', 'Service warranty', 'Grievance Redressal', 'FAQ']
    },
    {
      title: 'Technology',
      links: ['Electric mobility', 'About Mercedes me', 'Connect services']
    },
    {
      title: 'Discover Mercedes',
      links: ['Contact', 'Compliance Disclosure', 'Press Release', 'Careers', 'Privacy']
    }
  ]

  return (
    <>
      {/* Footer Columns */}
      <div className="bg-black grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-16 border-t border-mercedes-border">
        {footerColumns.map((col, index) => (
          <div key={index} className="footer-col">
            <h3 className="text-mercedes-red text-sm font-bold mb-4">{col.title}</h3>
            {col.links.map((link, idx) => (
              <Link key={idx} to="#" className="block text-white text-xs mb-2 hover:text-mercedes-blue transition-colors">
                {link}
              </Link>
            ))}
          </div>
        ))}
      </div>

      {/* Footer Bottom */}
      <footer className="bg-black text-center py-6 border-t border-mercedes-border">
        <p className="text-mercedes-gray text-xs">© 2025 Mercedes-Benz India. All rights reserved.</p>
      </footer>
    </>
  )
}

export default Footer