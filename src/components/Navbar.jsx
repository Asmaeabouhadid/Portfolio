import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaBars, FaTimes, FaMoon, FaSun } from 'react-icons/fa'
import { portfolioData } from '../data/portfolioData'

const Navbar = ({ darkMode, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Certificates', href: '#certificates' },
    { name: 'Contact', href: '#contact' },
  ]

  const navBackground = () => {
    if (scrolled) {
      return darkMode
        ? 'bg-gray-900/95 backdrop-blur-md shadow-lg'
        : 'bg-white/90 backdrop-blur-md shadow-lg'
    }
    return darkMode ? 'bg-transparent' : 'bg-white/70 backdrop-blur-md shadow-sm'
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${navBackground()}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <motion.a
            href="#home"
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-bold gradient-text"
          >
            {portfolioData.personal.name}
          </motion.a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`transition-colors duration-200 ${
                  darkMode
                    ? 'text-gray-300 hover:text-pink-300'
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                {item.name}
              </motion.a>
            ))}

            <button
              onClick={toggleTheme}
              className={`flex items-center justify-center w-10 h-10 rounded-full border transition-colors duration-200 ${
                darkMode
                  ? 'border-gray-700 text-gray-300 hover:text-pink-300'
                  : 'border-gray-300 text-gray-600 hover:text-blue-500'
              }`}
            >
              {darkMode ? <FaSun size={18} /> : <FaMoon size={18} />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-3">
            <button
              onClick={toggleTheme}
              className={`flex items-center justify-center w-10 h-10 rounded-full border transition-colors duration-200 ${
                darkMode
                  ? 'border-gray-700 text-gray-300 hover:text-pink-300'
                  : 'border-gray-300 text-gray-600 hover:text-blue-500'
              }`}
            >
              {darkMode ? <FaSun size={18} /> : <FaMoon size={18} />}
            </button>
            <button
              className={`md:hidden transition-colors ${
                darkMode ? 'text-gray-300 hover:text-pink-300' : 'text-gray-700 hover:text-blue-600'
              }`}
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{
          height: isOpen ? 'auto' : 0,
          opacity: isOpen ? 1 : 0,
        }}
        className={`md:hidden overflow-hidden backdrop-blur-md ${
          darkMode ? 'bg-gray-900/95' : 'bg-white/90'
        }`}
      >
        <div className="px-4 py-4 space-y-4">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`block transition-colors ${
                darkMode
                  ? 'text-gray-300 hover:text-pink-300'
                  : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              {item.name}
            </a>
          ))}
        </div>
      </motion.div>
    </motion.nav>
  )
}

export default Navbar

