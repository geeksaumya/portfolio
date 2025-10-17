import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.2,
        when: "beforeChildren",
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="about">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          About Me
        </motion.h2>
        <motion.div 
          className="about"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.p variants={itemVariants}>
            Hi, I'm Saumya Kale — a passionate and energetic soul who thrives on creativity, adventure, and constant learning. I believe in living life with simplicity, quality, and a touch of craziness. From binge-watching my favorite sitcoms and diving into music to exploring the outdoors through trekking, cycling, and yoga, I embrace all facets of life with enthusiasm.
          </motion.p>
          <motion.p variants={itemVariants}>
            A black belt in karate and a former professional cyclist, I bring discipline and determination to everything I do. Currently, as a computer science student, I'm deeply invested in coding—especially problem-solving through DSA and web development, with exciting projects and an internship underway.
          </motion.p>
          <motion.p variants={itemVariants}>
            Beyond tech, I love crafting, art, cooking, and organizing, always eager to turn ideas into impactful solutions. Let's connect and create something amazing!
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;