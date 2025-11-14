import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'
import { portfolioData } from '../data/portfolioData'

const Contact = ({ darkMode }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Thank you for your message! I will get back to you soon.')
    setFormData({ name: '', email: '', message: '' })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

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

  const labelClass = darkMode ? 'text-gray-300' : 'text-gray-700'
  const inputClass = darkMode
    ? 'bg-gray-700/50 border-gray-600 text-white placeholder-gray-400'
    : 'bg-white border-gray-300 text-gray-700 placeholder-gray-400'

  return (
    <section
      id="contact"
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
          Get In <span className="gradient-text">Touch</span>
        </motion.h2>

        <motion.div
          variants={itemVariants}
          className="w-24 h-1 bg-gradient-to-r from-blue-500 to-pink-300 mx-auto mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div>
              <h3 className="text-2xl font-semibold mb-4 gradient-text">
                Contact Information
              </h3>
              <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-6`}>
                Feel free to reach out if you want to collaborate or just say
                hello!
              </p>
            </div>

            <div className="space-y-4">
              <motion.div
                whileHover={{ scale: 1.05, x: 10 }}
                className={`flex items-center space-x-4 p-4 rounded-lg border transition-colors ${
                  darkMode
                    ? 'bg-gray-800/60 border-gray-700'
                    : 'bg-white border-gray-200 shadow-sm'
                }`}
              >
                <FaEnvelope className={`text-2xl ${darkMode ? 'text-blue-400' : 'text-blue-500'}`} />
                <div>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Email
                  </p>
                  <a
                    href={`mailto:${portfolioData.personal.email}`}
                    className={`transition-colors ${
                      darkMode
                        ? 'text-white hover:text-pink-300'
                        : 'text-blue-600 hover:text-blue-500'
                    }`}
                  >
                    {portfolioData.personal.email}
                  </a>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, x: 10 }}
                className={`flex items-center space-x-4 p-4 rounded-lg border transition-colors ${
                  darkMode
                    ? 'bg-gray-800/60 border-gray-700'
                    : 'bg-white border-gray-200 shadow-sm'
                }`}
              >
                <FaPhone className={`text-2xl ${darkMode ? 'text-blue-400' : 'text-blue-500'}`} />
                <div>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Phone
                  </p>
                  <a
                    href={`tel:${portfolioData.personal.phone}`}
                    className={`transition-colors ${
                      darkMode
                        ? 'text-white hover:text-pink-300'
                        : 'text-blue-600 hover:text-blue-500'
                    }`}
                  >
                    {portfolioData.personal.phone}
                  </a>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, x: 10 }}
                className={`flex items-center space-x-4 p-4 rounded-lg border transition-colors ${
                  darkMode
                    ? 'bg-gray-800/60 border-gray-700'
                    : 'bg-white border-gray-200 shadow-sm'
                }`}
              >
                <FaMapMarkerAlt className={`text-2xl ${darkMode ? 'text-blue-400' : 'text-blue-500'}`} />
                <div>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Location
                  </p>
                  <p className={darkMode ? 'text-white' : 'text-gray-700'}>
                    {portfolioData.personal.location}
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            variants={itemVariants}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div>
              <label
                htmlFor="name"
                className={`block mb-2 font-semibold ${labelClass}`}
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-blue-500 transition-colors ${inputClass}`}
                placeholder="Your Name"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className={`block mb-2 font-semibold ${labelClass}`}
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-blue-500 transition-colors ${inputClass}`}
                placeholder="your.email@example.com"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className={`block mb-2 font-semibold ${labelClass}`}
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-blue-500 transition-colors resize-none ${inputClass}`}
                placeholder="Your Message"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-pink-300 rounded-lg font-semibold text-white shadow-lg hover:shadow-xl transition-shadow"
            >
              Send Message
            </motion.button>
          </motion.form>
        </div>
      </motion.div>
    </section>
  )
}

export default Contact

