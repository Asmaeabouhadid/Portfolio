import { motion } from 'framer-motion'
import { portfolioData } from '../data/portfolioData'

const About = ({ darkMode }) => {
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
      id="about"
      className={`section-container transition-colors duration-500 ${
        darkMode ? 'bg-gray-900/70' : 'bg-white shadow-sm'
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
          About <span className="gradient-text">Me</span>
        </motion.h2>

        <motion.div
          variants={itemVariants}
          className="w-24 h-1 bg-gradient-to-r from-blue-500 to-pink-300 mx-auto mb-12"
        />

        <motion.p
          variants={itemVariants}
          className={`text-lg md:text-xl leading-relaxed mb-8 text-center whitespace-pre-line ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}
        >
          {portfolioData.personal.bio}
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12"
        >
          <div
            className={`p-6 rounded-lg border transition-colors ${
              darkMode
                ? 'bg-gray-800/70 border-gray-700'
                : 'bg-white border-gray-200 shadow-sm'
            }`}
          >
            <h3 className="text-xl font-semibold mb-2 gradient-text">Location</h3>
            <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
              {portfolioData.personal.location}
            </p>
          </div>
          <div
            className={`p-6 rounded-lg border transition-colors ${
              darkMode
                ? 'bg-gray-800/70 border-gray-700'
                : 'bg-white border-gray-200 shadow-sm'
            }`}
          >
            <h3 className="text-xl font-semibold mb-2 gradient-text">Email</h3>
            <a
              href={`mailto:${portfolioData.personal.email}`}
              className={`${
                darkMode
                  ? 'text-gray-300 hover:text-pink-300'
                  : 'text-blue-600 hover:text-blue-500'
              } transition-colors`}
            >
              {portfolioData.personal.email}
            </a>
          </div>
        </motion.div>

        {/* Education Section */}
        {portfolioData.education.length > 0 && (
          <motion.div variants={itemVariants} className="mt-12">
            <h3 className="text-2xl font-semibold mb-6 gradient-text text-center">
              Education
            </h3>
            <div className="space-y-4">
              {portfolioData.education.map((edu) => (
                <motion.div
                  key={edu.id}
                  whileHover={{ scale: 1.02, x: 10 }}
                  className={`p-6 rounded-lg border transition-colors ${
                    darkMode
                      ? 'bg-gray-800/70 border-gray-700'
                      : 'bg-white border-gray-200 shadow-sm'
                  }`}
                >
                  <h4
                    className={`text-xl font-semibold ${
                      darkMode ? 'text-white' : 'text-gray-800'
                    }`}
                  >
                    {edu.degree}
                  </h4>
                  <p
                    className={`mt-2 ${
                      darkMode ? 'text-blue-400' : 'text-blue-600'
                    }`}
                  >
                    {edu.institution}
                  </p>
                  <p
                    className={`mt-1 ${
                      darkMode ? 'text-gray-400' : 'text-gray-500'
                    }`}
                  >
                    {edu.duration}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </motion.div>
    </section>
  )
}

export default About

