import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Profile from './components/Profile';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Certificates from './components/Certificates';
import Projects from './components/Projects';
import Internships from './components/Internships';
import Hobbies from './components/Hobbies';
import Contact from './components/Contact';

function App() {
  const pageVariants = {
    initial: { opacity: 0 },
    in: { opacity: 1 },
    out: { opacity: 0 }
  };

  const pageTransition = {
    type: "tween",
    ease: "anticipate",
    duration: 0.5
  };

  // Create floating particles for background
  const createParticles = () => {
    const particles = [];
    for (let i = 0; i < 15; i++) {
      particles.push({
        id: i,
        size: Math.random() * 60 + 20,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 10
      });
    }
    return particles;
  };

  const particles = createParticles();

  return (
    <div className="App">
      {/* Floating Particles Background */}
      <div className="particles">
        {particles.map(particle => (
          <motion.div
            key={particle.id}
            className="particle"
            style={{
              width: particle.size,
              height: particle.size,
              left: `${particle.left}%`,
              top: `${particle.top}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 10, 0],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: 10 + particle.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <AnimatePresence>
        <motion.div
          initial="initial"
          animate="in"
          exit="out"
          variants={pageVariants}
          transition={pageTransition}
        >
          <Navbar />
          <Profile />
          <About />
          <Education />
          <Skills />
          <Certificates />
          <Projects />
          <Internships />
          <Hobbies />
          <Contact />
          
          {/* Footer */}
          <footer>
            <div className="container">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                &copy; 2025 Saumya Kale. All Rights Reserved.
              </motion.p>
            </div>
          </footer>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default App;