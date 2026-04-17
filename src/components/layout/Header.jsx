import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <header className="w-full bg-black flex justify-between items-center px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-3 fixed top-0 left-0 z-50 border-b border-mercedes-border">
      <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/sedan" className="nav-link">Models</Link>
        <Link to="#" className="nav-link">Buy</Link>
        <Link to="/service" className="nav-link">Services</Link>
        <Link to="/history" className="nav-link text-mercedes-blue font-semibold">Brand</Link>
      </div>

      <div className="logo">
        <Link to="/">
          <img 
            src="https://assets.oneweb.mercedes-benz.com/plugin/hp-assets/latest/images/brands/mercedes-benz/logo.svg"
            alt="Mercedes Logo"
            className="h-8 md:h-10 w-auto filter brightness-0 invert transition-transform duration-300 hover:scale-105"
          />
        </Link>
      </div>

      <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
        <Link to="#" className="nav-link">Provider/...</Link>
        <Link to="#" className="nav-link">★</Link>
        <Link to="#" className="nav-link">♡</Link>
        <Link to="#" className="nav-link">👤 Login</Link>
      </div>
    </header>
  )
}

export default Header