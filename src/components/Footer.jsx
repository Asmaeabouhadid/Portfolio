import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import { portfolioData } from '../data/portfolioData'

const iconMap = {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
}

const Footer = ({ darkMode }) => {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      className={`border-t py-8 transition-colors duration-500 ${
        darkMode ? 'bg-gray-950 border-gray-800' : 'bg-white border-gray-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-4 md:mb-0`}
          >
            © {currentYear} {portfolioData.personal.name}. All rights reserved.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex space-x-6"
          >
            {portfolioData.social.map((social) => {
              const Icon = iconMap[social.icon]
              return (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className={`transition-colors text-xl ${
                    darkMode
                      ? 'text-gray-400 hover:text-pink-300'
                      : 'text-gray-500 hover:text-blue-600'
                  }`}
                >
                  {Icon && <Icon />}
                </motion.a>
              )
            })}
          </motion.div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

