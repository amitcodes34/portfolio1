import React from 'react';
import { motion } from 'framer-motion';
import { User, Server, Code, Database } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-[#0f172a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary-600 rounded-full mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-12"
          >
            <div className="bg-gray-50 dark:bg-[#1E293B] rounded-2xl p-8 md:p-10 shadow-sm border border-gray-100 dark:border-gray-800 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 bg-primary-600 w-32 h-32 rounded-bl-full"></div>
              
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                <User className="mr-3 text-primary-600" />
                Professional Summary
              </h3>
              
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
                I am a CSE (AI & ML) student with strong problem-solving skills in Data Structures and Algorithms (DSA) and hands-on experience in building scalable backend systems and RESTful APIs using the MERN stack. I am passionate about backend development, system design, and DevOps technologies like Docker, Kubernetes, and Kafka.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-[#0B1120] p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col items-center text-center hover:-translate-y-1 transition-transform duration-300">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-500 rounded-lg flex items-center justify-center mb-4">
                    <Server size={24} />
                  </div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">Backend Architecture</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Designing scalable and fault-tolerant systems</p>
                </div>

                <div className="bg-white dark:bg-[#0B1120] p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col items-center text-center hover:-translate-y-1 transition-transform duration-300">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-500 rounded-lg flex items-center justify-center mb-4">
                    <Code size={24} />
                  </div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">Problem Solving</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">400+ DSA problems solved and competitive programming</p>
                </div>

                <div className="bg-white dark:bg-[#0B1120] p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col items-center text-center hover:-translate-y-1 transition-transform duration-300">
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-500 rounded-lg flex items-center justify-center mb-4">
                    <Database size={24} />
                  </div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">Modern Stack</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">MERN stack, SQL/NoSQL databases, and DevOps tools</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
