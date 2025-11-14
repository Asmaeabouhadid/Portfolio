import { motion } from 'framer-motion'
import { FaBriefcase } from 'react-icons/fa'
import { portfolioData } from '../data/portfolioData'

const Experience = ({ darkMode }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <section
      id="experience"
      className={`section-container transition-colors duration-500 ${
        darkMode ? 'bg-gray-900/70' : 'bg-white'
      }`}
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
        className="max-w-4xl mx-auto"
      >
        <motion.h2
          variants={itemVariants}
          className="text-4xl md:text-5xl font-bold text-center mb-4"
        >
          Work <span className="gradient-text">Experience</span>
        </motion.h2>

        <motion.div
          variants={itemVariants}
          className="w-24 h-1 bg-gradient-to-r from-blue-500 to-pink-300 mx-auto mb-12"
        />

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-pink-300 hidden md:block" />

          <div className="space-y-8">
            {portfolioData.experience.map((exp, index) => (
              <motion.div
                key={exp.id}
                variants={itemVariants}
                whileHover={{ scale: 1.02, x: 10 }}
                className={`relative p-6 rounded-lg border transition-all duration-300 ml-0 md:ml-16 ${
                  darkMode
                    ? 'bg-gray-800/60 border-gray-700 hover:border-blue-500'
                    : 'bg-white border-gray-200 shadow-sm hover:border-blue-300'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute -left-12 top-6 hidden md:block">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center border-4 ${
                      darkMode ? 'bg-blue-500 border-gray-900' : 'bg-blue-500 border-white'
                    }`}
                  >
                    <FaBriefcase className="text-white text-xs" />
                  </div>
                </div>

                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                  <h3 className="text-2xl font-semibold gradient-text">
                    {exp.position}
                  </h3>
                  <span
                    className={`font-semibold mt-1 md:mt-0 ${
                      darkMode ? 'text-blue-400' : 'text-blue-600'
                    }`}
                  >
                    {exp.duration}
                  </span>
                </div>
                <h4 className={`text-xl mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                  {exp.company}
                </h4>
                <p className={darkMode ? 'text-gray-300 leading-relaxed' : 'text-gray-600 leading-relaxed'}>
                  {exp.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default Experience

