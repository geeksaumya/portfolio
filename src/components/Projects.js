import React from 'react';
import { motion } from 'framer-motion';

const Projects = () => {
  const projectsData = [
    {
      category: "AI/ML Projects",
      items: [
        {
          title: "Text Classification (IMDb)",
          description: "Sentiment analysis using TensorFlow"
        },
        {
          title: "Landmark Detection & Pet Classification",
          description: "Image recognition with TensorFlow/Keras"
        }
      ]
    },
    {
      category: "Web Development Mini Projects",
      items: [
        {
          title: "To-Do List App",
          description: "Built with JavaScript"
        },
        {
          title: "Real-Time Weather App",
          description: "Built with JavaScript + Fetch API"
        },
        {
          title: "Quiz App",
          description: "Built with JavaScript"
        },
        {
          title: "Portfolio Website",
          description: "Built with HTML/CSS"
        },
        {
          title: "Tic Tac Toe Game",
          description: "Built with JavaScript"
        },
        {
          title: "Wordle Clone",
          description: "Built with JavaScript"
        }
      ]
    },
    {
      category: "Hackathon Projects",
      items: [
        {
          title: "Blockchain-based Drug Trafficking Tracker",
          description: "CSV parsing in JavaScript; Top 10 in IDEATHON"
        },
        {
          title: "SOS App",
          description: "Flask + Python + JS; Live location & WhatsApp integration; Finalist in Tynet 2.0 Hackathon (Top 21/1000)"
        }
      ]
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
    hidden: { x: -30, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="projects">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Projects
        </motion.h2>
        <motion.div 
          className="projects"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projectsData.map((category, categoryIndex) => (
            <motion.div 
              key={categoryIndex}
              className="project-category"
              variants={itemVariants}
            >
              <h3>{category.category}</h3>
              {category.items.map((project, projectIndex) => (
                <motion.div 
                  key={projectIndex}
                  className="project-item"
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.05,
                    rotateX: 5
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <h4>{project.title}</h4>
                  <p>{project.description}</p>
                </motion.div>
              ))}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;