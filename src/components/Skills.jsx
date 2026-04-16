import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      skills: ["Java", "Python", "SQL", "JavaScript", "HTML", "CSS"],
      color: "border-blue-500"
    },
    {
      title: "Frontend",
      skills: ["React.js", "Tailwind CSS", "Next.js (Basic)"],
      color: "border-purple-500"
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express.js", "REST APIs", "Authentication", "Authorization"],
      color: "border-green-500"
    },
    {
      title: "Databases",
      skills: ["MongoDB", "MySQL", "PostgreSQL", "Redis"],
      color: "border-yellow-500"
    },
    {
      title: "DevOps",
      skills: ["Docker", "Kubernetes", "CI/CD", "Nginx", "Apache Kafka"],
      color: "border-orange-500"
    },
    {
      title: "System Design",
      skills: ["Load Balancing", "Message Queues", "Fault Tolerance", "CDN"],
      color: "border-red-500"
    },
    {
      title: "Core CS",
      skills: ["DSA", "OOP", "DBMS", "OS", "Computer Networks"],
      color: "border-teal-500"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-[#0B1120]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Technical Skills</h2>
          <div className="w-20 h-1 bg-primary-600 rounded-full mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              key={index}
              className={`bg-white dark:bg-[#1E293B] rounded-2xl p-6 shadow-sm border-t-4 ${category.color} border-x border-b border-gray-100 dark:border-gray-800 hover:shadow-md transition-shadow`}
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span 
                    key={skillIndex} 
                    className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
