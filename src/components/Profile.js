import React from 'react';
import { motion } from 'framer-motion';

const Profile = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.3,
        when: "beforeChildren",
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="profile">
      <div className="container">
        <motion.div 
          className="profile"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div 
            className="profile-img-container"
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
          >
            <img 
              src="/img.jpg" 
              alt="Saumya Kale" 
              className="profile-img floating"
            />
          </motion.div>
          
          <motion.h1 
            className="profile-name"
            variants={itemVariants}
          >
            Saumya Kale
          </motion.h1>
          
          <motion.p 
            className="profile-title"
            variants={itemVariants}
          >
            Computer Science Student | Developer | Learner
          </motion.p>
          
          <motion.div 
            className="social-links"
            variants={itemVariants}
          >
            <motion.a 
              href="https://www.linkedin.com/in/saumyakale/" 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <i className="fab fa-linkedin-in"></i>
            </motion.a>
            <motion.a 
              href="https://github.com/geeksaumya" 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
            >
              <i className="fab fa-github"></i>
            </motion.a>
            <motion.a 
              href="https://leetcode.com/u/SaumyaKale/" 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <i className="fas fa-code"></i>
            </motion.a>
            <motion.a 
              href="https://www.instagram.com/_saumyakale/" 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
            >
              <i className="fab fa-instagram"></i>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Profile;