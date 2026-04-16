import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, Layout, BookOpen } from 'lucide-react';

const Achievements = () => {
  return (
    <section id="achievements" className="py-20 bg-gray-50 dark:bg-[#0B1120]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Achievements & Certifications</h2>
          <div className="w-20 h-1 bg-primary-600 rounded-full mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Stats Cards */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-[#1E293B] p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 text-center"
          >
            <div className="w-12 h-12 mx-auto bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-500 rounded-full flex items-center justify-center mb-4">
              <Layout size={24} />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">400+</h3>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">DSA Problems Solved</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-[#1E293B] p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 text-center"
          >
            <div className="w-12 h-12 mx-auto bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-500 rounded-full flex items-center justify-center mb-4">
              <BookOpen size={24} />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">1400+</h3>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">LeetCode Rating</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-[#1E293B] p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 text-center"
          >
            <div className="w-12 h-12 mx-auto bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-500 rounded-full flex items-center justify-center mb-4">
              <Trophy size={24} />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">B.Tech</h3>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">UIET Rohtak (7.3 CGPA)</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-white dark:bg-[#1E293B] p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 text-center"
          >
            <div className="w-12 h-12 mx-auto bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-500 rounded-full flex items-center justify-center mb-4">
              <Award size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 mt-2">Active</h3>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">CodeChef & GFG</p>
          </motion.div>
        </div>

        <div className="bg-white dark:bg-[#1E293B] rounded-2xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden">
          <div className="absolute -right-10 -top-10 text-gray-50 dark:text-gray-800 opacity-50">
            <Trophy size={200} />
          </div>
          
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 relative z-10 flex items-center">
            <Award className="mr-3 text-primary-500" />
            Hackathons & Competitions
          </h3>
          
          <div className="space-y-6 relative z-10">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex border-l-2 border-primary-500 pl-4 py-1"
            >
              <div>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white">2nd Rank</h4>
                <p className="text-primary-600 dark:text-primary-500 font-medium">Geekhub@UIET 2.0 Hackathon</p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex border-l-2 border-gray-300 dark:border-gray-600 pl-4 py-1"
            >
              <div>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white">Participant</h4>
                <p className="text-gray-600 dark:text-gray-400 font-medium">Code Clash 2025</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
