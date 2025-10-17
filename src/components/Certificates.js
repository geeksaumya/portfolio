import React from 'react';
import { motion } from 'framer-motion';

const Certificates = () => {
  const certificatesData = [
    {
      category: "Red Hat Certification",
      items: [
        {
          title: "Red Hat Application Development I: Programming in Java EE (AD183 - RHA) - Ver. 7.0",
          issuer: "Red Hat",
          date: "August 23, 2025",
          link: "https://www.credly.com/badges/58f5e83f-5c36-4254-ae59-095720df0198"
        }
      ]
    },
    {
      category: "Blockchain",
      items: [
        {
          title: "Blockchain Platforms",
          date: "July 20, 2025",
          link: "https://www.coursera.org/account/accomplishments/verify/FDVJW4QZV45T"
        }
      ]
    },
    {
      category: "Software Engineering",
      items: [
        {
          title: "Software Engineering: Software Design and Project Management",
          date: "July 19, 2025",
          link: "https://www.coursera.org/account/accomplishments/verify/7UNUTHPJDHSO"
        }
      ]
    },
    {
      category: "Agile Project Management",
      items: [
        {
          title: "Agile Project Management (Google)",
          date: "June 17, 2025",
          link: "https://www.coursera.org/account/accomplishments/verify/6BXAEFJAXXQE"
        },
        {
          title: "Agile with Atlassian Jira (Atlassian)",
          date: "June 7, 2025",
          link: "https://www.coursera.org/account/accomplishments/verify/RCGENQW9WXQQ"
        }
      ]
    },
    {
      category: "Full-stack Development with Django",
      items: [
        {
          title: "Managing Migrations",
          date: "March 19, 2025",
          link: "https://www.notion.so/coursera.org/programs/computer-science-engineering-second-year-lqld4/learn/django-database-migrations"
        },
        {
          title: "Django Web Framework (Meta)",
          date: "March 19, 2025",
          link: "https://www.coursera.org/account/accomplishments/verify/52RFTDZJ27KE"
        }
      ]
    },
    {
      category: "Cybersecurity",
      items: [
        {
          title: "Foundations of Cybersecurity (Google)",
          date: "March 18, 2025",
          link: "https://www.coursera.org/account/accomplishments/verify/L7G54SOZW91V"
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
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="certificates">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Certificates
        </motion.h2>
        <motion.div 
          className="certificates"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {certificatesData.map((category, categoryIndex) => (
            <motion.div 
              key={categoryIndex}
              className="certificate-category"
              variants={itemVariants}
            >
              <h3>{category.category}</h3>
              {category.items.map((cert, certIndex) => (
                <motion.div 
                  key={certIndex}
                  className="certificate-item"
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.03,
                    rotateZ: 1
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <h4>{cert.title}</h4>
                  {cert.issuer && <p>Issued by: {cert.issuer}</p>}
                  <p>Date issued: {cert.date}</p>
                  <a href={cert.link} target="_blank" rel="noopener noreferrer">
                    Verify Certificate
                  </a>
                </motion.div>
              ))}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Certificates;