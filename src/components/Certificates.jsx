import { motion } from 'framer-motion'
import { FaCertificate, FaExternalLinkAlt } from 'react-icons/fa'
import { portfolioData } from '../data/portfolioData'

const Certificates = ({ darkMode }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <section
      id="certificates"
      className={`section-container transition-colors duration-500 ${
        darkMode ? 'bg-gray-900/70' : 'bg-white'
      }`}
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        <motion.h2
          variants={itemVariants}
          className="text-4xl md:text-5xl font-bold text-center mb-4"
        >
          My <span className="gradient-text">Certificates</span>
        </motion.h2>

        <motion.div
          variants={itemVariants}
          className="w-24 h-1 bg-gradient-to-r from-blue-500 to-pink-300 mx-auto mb-12"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {portfolioData.certificates.map((certificate) => (
            <motion.a
              key={certificate.id}
              href={certificate.url}
              target="_blank"
              rel="noopener noreferrer"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className={`p-4 rounded-lg border transition-all duration-300 cursor-pointer group block ${
                darkMode
                  ? 'bg-gray-900/80 border-gray-700 hover:border-blue-500'
                  : 'bg-white border-gray-200 shadow-sm hover:border-blue-300'
              }`}
            >
              <div className="flex flex-col items-center text-center h-full">
                <div className="mb-3">
                  <FaCertificate
                    className={`text-3xl transition-colors ${
                      darkMode
                        ? 'text-blue-400 group-hover:text-blue-300'
                        : 'text-blue-500 group-hover:text-blue-600'
                    }`}
                  />
                </div>
                <h3
                  className={`text-sm font-semibold mb-1 line-clamp-2 transition-colors ${
                    darkMode
                      ? 'text-white group-hover:text-pink-300'
                      : 'text-gray-800 group-hover:text-blue-600'
                  }`}
                >
                  {certificate.title}
                </h3>
                <p
                  className={`text-xs mb-2 line-clamp-1 ${
                    darkMode ? 'text-gray-400' : 'text-gray-500'
                  }`}
                >
                  {certificate.issuer}
                </p>
                <div className="flex items-center justify-between w-full mt-auto">
                  <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                    {certificate.date}
                  </span>
                  <FaExternalLinkAlt
                    className={`text-xs transition-colors opacity-0 group-hover:opacity-100 ${
                      darkMode ? 'text-gray-500 group-hover:text-blue-400' : 'text-gray-400 group-hover:text-blue-500'
                    }`}
                  />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Certificates

