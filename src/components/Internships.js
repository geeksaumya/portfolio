import React from 'react';
import { motion } from 'framer-motion';

const Internships = () => {
  const internshipsData = [
    {
      title: "AI/ML Intern",
      company: "Personify",
      date: "Aug – Sept 2024",
      responsibilities: [
        "Developed text classification and image recognition models",
        "Mentored and collaborated on ML model building"
      ]
    },
    {
      title: "TMCV-BU Project Intern",
      company: "Tata Motors Ltd. (CVBU, Pune)",
      date: "Jun – Sept 2025",
      responsibilities: [
        "Developed Digital Dashboard for Skill Development Center (Flask backend, MySQL, frontend with HTML/CSS/JS)",
        "Implemented QR-based authentication, Excel data import/export, live dashboards for ~10,000+ employees",
        "Learned real-world software engineering: system design, documentation, deployment, and collaboration",
        "Outcome: Automated manual workflows, improved reporting and audit trails"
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
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "backOut"
      }
    }
  };

  return (
    <section id="internships">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Internships
        </motion.h2>
        <motion.div 
          className="internships"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {internshipsData.map((internship, index) => (
            <motion.div 
              key={index}
              className="internship-item"
              variants={itemVariants}
              whileHover={{ 
                scale: 1.03,
                rotateY: 5
              }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <h3>{internship.title}</h3>
              <div className="company">{internship.company}</div>
              <div className="date">{internship.date}</div>
              <ul>
                {internship.responsibilities.map((responsibility, respIndex) => (
                  <motion.li 
                    key={respIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: respIndex * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {responsibility}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Internships;