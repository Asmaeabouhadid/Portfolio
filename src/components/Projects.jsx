import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const projects = [
  {
    id: 1,
    title: "Écosystème Web & Mobile à Microservices pour l’Optimisation des Trajets d’Ambulances",
    description:
      "Écosystème full‑stack à microservices pour optimiser les trajets d’ambulances et l’échange de services en temps réel. Spring Boot + Eureka (Server/Client), API REST sécurisées (JWT), PostgreSQL & MongoDB, Angular (web) et Flutter (mobile). Pipeline CI/CD et approche Agile Scrum.",
    technologies: [
      "Spring Boot",
      "Eureka",
      "Angular",
      "Flutter",
      "PostgreSQL",
      "MongoDB",
      "Docker",
      "JWT",
      "CI/CD",
      "Scrum",
    ],
    image: "/ambul.jpeg",
    github: "https://github.com/optimiser-itineraires-des-ambulances/service-ambulance",
    demo: null,
  },
  {
    id: 2,
    title: "Échange de services – Web & Mobile",
    description:
      "Plateforme d’échange de services entre utilisateurs. Backend Spring Boot (API REST), frontend Angular et app mobile Flutter. Données relationnelles sous MySQL Workbench et auth/synchro temps réel via Supabase.",
    technologies: ["Spring Boot", "Angular", "Flutter", "MySQL Workbench", "Supabase"],
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200",
    github: "https://github.com/iir-projets/projet-multiplateforme-e2425g4_4",
    demo: null,
  },
  {
    id: 3,
    title: "Réservation des salles – Web & Mobile",
    description:
      "Application de réservation des salles avec gestion des créneaux, authentification et interface intuitive. Stack Spring Boot, Angular, Flutter et MySQL.",
    technologies: ["Spring Boot", "Angular", "Flutter", "MySQL"],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200",
    github: "https://github.com/Zakariae4AL/Reservation_des_salles",
    demo: null,
  },
  {
    id: 4,
    title: "Gestion de Bibliothèque (Python, Scrum)",
    description:
      "Système de gestion de bibliothèque (livres, emprunts, retours, usagers) réalisé en Python, orchestré en Agile/Scrum avec suivi des livrables et priorités.",
    technologies: ["Python", "Scrum"],
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200",
    github: "https://github.com/Asmaeabouhadid/Gestion_biblio/tree/main",
    demo: null,
  },
  {
    id: 5,
    title: "Data Mining – Prédiction des Maladies Cardiaques",
    description:
      "Pipeline d’apprentissage automatique pour prédire la présence de maladies cardiaques. Feature selection (RFE, Exhaustive, Backward, Forward) + SVM, Firefly, Naive Bayes. Meilleure précision: 92.16% (RFE + Firefly).",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "XGBoost",
      "SQL",
      "PostgreSQL",
      "Matplotlib",
      "Seaborn",
      "Power BI",
      "Airflow",
      "Docker",
    ],
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200",
    github: "https://github.com/Zakariae4AL/Projet_Data_Mining",
    demo: null,
  },
  {
    id: 6,
    title: "Pharmacie Mapping – Flutter + Supabase",
    description:
      "App mobile de géolocalisation des pharmacies proches, horaires et détails, avec expérience fluide et moderne (Flutter, Supabase).",
    technologies: ["Flutter", "Supabase"],
    image: "/pharm.jpg",
    github: "https://github.com/iir-projets/cartes-g4-Asmaeabouhadid/tree/main/MapingEmsi",
    demo: null,
  },
  {
    id: 7,
    title: "Collaborative TODO List (Web & Mobile)",
    description:
      "Gestion collaborative des tâches avec inscription, auth, gestion/partage de todo, notifications et productivité multi‑plateforme.",
    technologies: ["Java", "SQLite", "Android"],
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1200",
    github: "https://github.com/Asmaeabouhadid/todo-app",
    demo: null,
  },
  {
    id: 8,
    title: "PFE – Full Stack IA + Pipeline DevOps",
    description:
      "PFE chez AIKINI (02/2025–06/2025). Architecture Full Stack IA, pipeline CI/CD, Docker, tests auto (unitaires & Selenium), qualité code (SonarQube), intégration de LLM (Ollama, Mistral) et RAG.",
    technologies: [
      "React",
      "React Native",
      "Spring Boot",
      "MySQL",
      "Ollama",
      "Mistral",
      "Docker",
      "Selenium",
      "RAG",
    ],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200",
    github: "https://github.com/Zakariae4AL/PFE_gestion_des_patrimoines_ai",
    demo: null,
  },
  {
    id: 9,
    title: "ERP Odoo + E‑commerce – Digitalisation d’Entreprise",
    description:
      "Digitalisation des processus (ventes, achats, stocks, RH, facturation) et e‑commerce interconnecté. Résultats: −40% temps de traitement et meilleure traçabilité.",
    technologies: ["Odoo", "E‑commerce", "ERP"],
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1200",
    github: "https://github.com/Asmaeabouhadid/Ecommerce_digitalizer",
    demo: null,
  },
  {
    id: 10,
    title: "Gestion des Livres – Spring Boot + React",
    description:
      "Gestion complète de livres, emprunts et utilisateurs. API REST Spring Boot et UI moderne React pour une UX réactive.",
    technologies: ["Spring Boot", "React"],
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200",
    github: "https://github.com/Zakariae4AL/gestion_des_livres",
    demo: null,
  },
  {
    id: 11,
    title: "Gestion des Réservations d’Hôtels (Java)",
    description:
      "Application Java pour gérer chambres, réservations, clients et disponibilités avec recherche et filtres avancés.",
    technologies: ["Java"],
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200",
    github: "https://github.com/Asmaeabouhadid/GestiondesR-servationsd-H-tels",
    demo: null,
  },
]

const Projects = ({ darkMode }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <section
      id="projects"
      className={`section-container transition-colors duration-500 ${
        darkMode ? 'bg-gray-900/80' : 'bg-white'
      }`}
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={containerVariants}
      >
        <motion.h2
          variants={itemVariants}
          className="text-4xl md:text-5xl font-bold text-center mb-4"
        >
          My <span className="gradient-text">Projects</span>
        </motion.h2>

        <motion.div
          variants={itemVariants}
          className="w-24 h-1 bg-gradient-to-r from-blue-500 to-pink-300 mx-auto mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`rounded-xl overflow-hidden border transition-all duration-300 ${
                darkMode
                  ? 'bg-gray-800/60 border-gray-700 hover:border-blue-500'
                  : 'bg-white border-gray-200 shadow-md hover:shadow-lg'
              }`}
            >
              {/* Design innovant avec gradient et formes géométriques */}
              <div className={`relative h-52 overflow-hidden ${
                darkMode 
                  ? 'bg-gradient-to-br from-blue-900/40 via-pink-900/30 to-blue-800/40' 
                  : 'bg-gradient-to-br from-blue-100 via-pink-50 to-blue-100'
              }`}>
                {/* Motif géométrique animé */}
                <div className="absolute inset-0 opacity-20">
                  <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id={`gradient-${project.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={darkMode ? "#3b82f6" : "#60a5fa"} stopOpacity="0.4" />
                        <stop offset="50%" stopColor={darkMode ? "#ec4899" : "#f472b6"} stopOpacity="0.3" />
                        <stop offset="100%" stopColor={darkMode ? "#3b82f6" : "#60a5fa"} stopOpacity="0.4" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M0,100 Q100,50 200,100 T400,100"
                      fill="none"
                      stroke={`url(#gradient-${project.id})`}
                      strokeWidth="2"
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 1.5 }}
                    />
                    <motion.circle
                      cx="100"
                      cy="100"
                      r="30"
                      fill={darkMode ? "rgba(59, 130, 246, 0.2)" : "rgba(96, 165, 250, 0.2)"}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: 0.3, type: "spring" }}
                    />
                    <motion.circle
                      cx="300"
                      cy="100"
                      r="25"
                      fill={darkMode ? "rgba(236, 72, 153, 0.2)" : "rgba(244, 114, 182, 0.2)"}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: 0.5, type: "spring" }}
                    />
                    <motion.polygon
                      points="200,50 250,100 200,150 150,100"
                      fill="none"
                      stroke={darkMode ? "rgba(59, 130, 246, 0.3)" : "rgba(96, 165, 250, 0.3)"}
                      strokeWidth="2"
                      initial={{ rotate: 0 }}
                      whileHover={{ rotate: 45 }}
                      transition={{ duration: 0.5 }}
                    />
                  </svg>
                </div>
                
                {/* Icônes de technologies principales avec effet glassmorphism */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex flex-wrap gap-3 justify-center items-center px-4">
                    {project.technologies.slice(0, 4).map((tech, idx) => (
                      <motion.div
                        key={tech}
                        initial={{ scale: 0, rotate: -180, opacity: 0 }}
                        whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
                        whileHover={{ scale: 1.2, rotate: 5, y: -5 }}
                        transition={{ delay: idx * 0.1, type: "spring", stiffness: 200 }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold backdrop-blur-md ${
                          darkMode
                            ? 'bg-blue-500/20 text-blue-200 border border-blue-400/30 shadow-lg shadow-blue-500/20'
                            : 'bg-white/80 text-blue-700 border border-blue-200 shadow-lg shadow-blue-200/30'
                        } transition-all duration-300`}
                      >
                        {tech}
                      </motion.div>
                    ))}
                    {project.technologies.length > 4 && (
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.4, type: "spring" }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold backdrop-blur-md ${
                          darkMode
                            ? 'bg-pink-500/20 text-pink-200 border border-pink-400/30'
                            : 'bg-white/80 text-pink-700 border border-pink-200'
                        } shadow-lg`}
                      >
                        +{project.technologies.length - 4}
                      </motion.div>
                    )}
                  </div>
                </div>
                
                {/* Effet de brillance animé */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent ${
                    darkMode ? 'opacity-20' : 'opacity-30'
                  }`}
                  animate={{
                    x: ['-100%', '200%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 2,
                    ease: "easeInOut",
                  }}
                  style={{ width: '50%', transform: 'skewX(-20deg)' }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-3 gradient-text">
                  {project.title}
                </h3>
                <p
                  className={`mb-4 leading-relaxed ${
                    darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}
                >
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`px-3 py-1 rounded-full text-xs border ${
                        darkMode
                          ? 'bg-blue-500/15 text-blue-200 border-blue-400/20'
                          : 'bg-pink-100 text-pink-300 border-pink-200'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center space-x-2 transition-colors ${
                      darkMode
                        ? 'text-gray-300 hover:text-pink-300'
                        : 'text-gray-600 hover:text-blue-600'
                    }`}
                  >
                    <FaGithub />
                    <span>Code</span>
                  </motion.a>
                  {project.demo && (
                    <motion.a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex items-center space-x-2 transition-colors ${
                        darkMode
                          ? 'text-gray-300 hover:text-pink-300'
                          : 'text-gray-600 hover:text-pink-600'
                      }`}
                    >
                      <FaExternalLinkAlt />
                      <span>Live Demo</span>
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Projects

