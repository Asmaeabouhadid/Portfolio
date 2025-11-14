import { motion } from 'framer-motion'
import { portfolioData } from '../data/portfolioData'

const Skills = ({ darkMode }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const skillItemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3,
      },
    },
  }

  return (
    <section
      id="skills"
      className={`section-container transition-colors duration-500 ${
        darkMode ? 'bg-gray-900/70' : 'bg-white shadow-sm'
      }`}
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        <motion.h2
          variants={itemVariants}
          className="text-4xl md:text-5xl font-bold text-center mb-4"
        >
          My <span className="gradient-text">Skills</span>
        </motion.h2>

        <motion.div
          variants={itemVariants}
          className="w-24 h-1 bg-gradient-to-r from-blue-500 to-pink-300 mx-auto mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioData.skills.map((skillCategory, index) => (
            <motion.div
              key={skillCategory.category}
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              className={`p-6 rounded-lg border transition-all duration-300 ${
                darkMode
                  ? 'bg-gray-800/70 border-gray-700 hover:border-blue-500'
                  : 'bg-white border-gray-200 shadow-sm hover:border-blue-300'
              }`}
            >
              <h3 className="text-2xl font-semibold mb-4 gradient-text text-center">
                {skillCategory.category}
              </h3>
              <div className="flex flex-wrap gap-2 justify-center">
                {skillCategory.items.map((item, itemIndex) => (
                  <motion.span
                    key={item}
                    variants={skillItemVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ delay: itemIndex * 0.05 }}
                    whileHover={{ scale: 1.1 }}
                    className={`px-3 py-1.5 rounded-full text-sm border transition-all duration-200 cursor-default ${
                      darkMode
                        ? 'bg-blue-500/20 text-blue-300 border-blue-500/30 hover:bg-blue-500/30 hover:border-blue-400'
                        : 'bg-pink-100 text-pink-300 border-pink-200 hover:bg-pink-200 hover:border-pink-300'
                    }`}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Skills
