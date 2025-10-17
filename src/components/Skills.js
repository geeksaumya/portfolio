import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillsData = [
    {
      category: "Programming Languages",
      skills: ["C", "C++", "Python", "Java", "HTML", "CSS", "JavaScript"]
    },
    {
      category: "Data Structures & Algorithms",
      skills: ["Arrays", "Strings", "Linked Lists", "Trees", "Graphs", "Stacks", "Queues", "Sorting", "Searching"]
    },
    {
      category: "AI/ML",
      skills: ["Supervised Learning", "Text Classification (NLP)", "Image Recognition (CV)", "Model Evaluation", "NumPy", "Pandas", "Scikit-learn", "TensorFlow", "Keras", "PyTorch"]
    },
    {
      category: "Web Development",
      skills: ["Frontend: HTML, CSS, JavaScript", "Backend: Flask, basics of Node.js", "API Integration: Fetch API, WhatsApp API"]
    },
    {
      category: "Tools",
      skills: ["Google Colab", "GitHub", "Basic Linux/Terminal usage"]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.2,
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "backOut"
      }
    }
  };

  return (
    <section id="skills">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Skills
        </motion.h2>
        <motion.div 
          className="skills"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div 
            className="skills-grid"
            variants={containerVariants}
          >
            {skillsData.map((skillCategory, index) => (
              <motion.div 
                key={index}
                className="skill-category"
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 10
                }}
              >
                <h3>{skillCategory.category}</h3>
                <ul>
                  {skillCategory.skills.map((skill, skillIndex) => (
                    <motion.li 
                      key={skillIndex}
                      whileHover={{ scale: 1.05, x: 10 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;