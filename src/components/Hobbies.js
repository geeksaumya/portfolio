import React from 'react';
import { motion } from 'framer-motion';

const Hobbies = () => {
  const hobbiesData = [
    {
      category: "🎬 Entertainment",
      activities: "TV shows (HIMYM, TBBT, Fresh off the boat), music (Hasan Raheem, indie), movies (3 Idiots), reading (The Secret, Enid Blyton, Sudha Murthy)"
    },
    {
      category: "🚴 Sports",
      activities: "Professional cycling, karate black belt, athletics, yoga, adventure trekking/hiking"
    },
    {
      category: "🎨 Creative",
      activities: "Craft (Ganesh idols), art (mandalas, drawing, painting), dancing for fun"
    },
    {
      category: "🧩 Organizing & Misc",
      activities: "Event planning, cooking/baking, rangoli/mehendi, puzzles"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.2,
        when: "beforeChildren",
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="hobbies">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Hobbies & Interests
        </motion.h2>
        <motion.div 
          className="hobbies"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.table 
            className="hobbies-table"
            variants={itemVariants}
          >
            <thead>
              <tr>
                <th>Category</th>
                <th>Activities</th>
              </tr>
            </thead>
            <tbody>
              {hobbiesData.map((hobby, index) => (
                <motion.tr 
                  key={index}
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.02,
                    backgroundColor: "rgba(213, 238, 240, 0.1)"
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <td>
                    <span className="emoji">{hobby.category.split(' ')[0]}</span>
                    {hobby.category.split(' ').slice(1).join(' ')}
                  </td>
                  <td>{hobby.activities}</td>
                </motion.tr>
              ))}
            </tbody>
          </motion.table>
        </motion.div>
      </div>
    </section>
  );
};

export default Hobbies;