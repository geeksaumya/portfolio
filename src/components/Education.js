import React from 'react';
import { motion } from 'framer-motion';

const Education = () => {
  const educationData = [
    {
      institution: "Pimpri Chinchwad University, Pune",
      degree: "Bachelor of Technology - BTech, Computer Science Engineering",
      period: "2023 - 2027",
      grade: "8.61 CGPA"
    },
    {
      institution: "St. Ursula higher secondary school",
      degree: "High School, Science",
      period: "2021 - 2023",
      grade: "64.33%"
    },
    {
      institution: "TMEET's Vidya Niketan English Medium School",
      degree: "School",
      period: "2021",
      grade: "89.20%"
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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="education">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Education
        </motion.h2>
        <motion.div 
          className="education"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.table 
            className="education-table"
            variants={itemVariants}
          >
            <thead>
              <tr>
                <th>Institution</th>
                <th>Degree</th>
                <th>Period</th>
                <th>Grade</th>
              </tr>
            </thead>
            <tbody>
              {educationData.map((edu, index) => (
                <motion.tr 
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <td>{edu.institution}</td>
                  <td>{edu.degree}</td>
                  <td>{edu.period}</td>
                  <td>{edu.grade}</td>
                </motion.tr>
              ))}
            </tbody>
          </motion.table>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;