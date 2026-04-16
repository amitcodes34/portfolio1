import React from 'react';
import { motion } from 'framer-motion';
import { Code, ExternalLink, Zap, Terminal } from 'lucide-react';

const CodingProfiles = () => {
  const profiles = [
    {
      platform: "LeetCode",
      rating: "1400+ Rating",
      url: "https://leetcode.com/u/amitkumarnike76/",
      color: "bg-orange-500",
      bgLight: "bg-orange-50",
      bgDark: "dark:bg-orange-900/20"
    },
    {
      platform: "GeeksforGeeks",
      rating: "Active Problem Solver",
      url: "https://www.geeksforgeeks.org/user/amitraj34/",
      color: "bg-green-500",
      bgLight: "bg-green-50",
      bgDark: "dark:bg-green-900/20"
    },
    {
      platform: "CodeChef",
      rating: "Competitive Programmer",
      url: "https://www.codechef.com/users/rajkumar59/",
      color: "bg-blue-500",
      bgLight: "bg-blue-50",
      bgDark: "dark:bg-blue-900/20"
    }
  ];

  const strengths = ["Arrays", "Sliding Window", "Hashing", "Problem Solving", "Time Complexity Optimization"];

  return (
    <section id="coding-profiles" className="py-20 bg-white dark:bg-[#0f172a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Coding Profiles</h2>
          <div className="w-20 h-1 bg-primary-600 rounded-full mx-auto"></div>
          <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto flex items-center justify-center">
            <Zap className="text-yellow-500 mr-2" />
            Solved 400+ DSA problems across multiple platforms with strong focus on problem-solving and optimization.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {profiles.map((profile, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              key={index}
              className={`rounded-2xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-all group ${profile.bgLight} ${profile.bgDark}`}
            >
              <div className="flex justify-between items-center mb-4">
                <div className={`w-3 h-3 rounded-full ${profile.color}`}></div>
                <a 
                  href={profile.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  <ExternalLink size={20} />
                </a>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{profile.platform}</h3>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{profile.rating}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="bg-gray-50 dark:bg-[#1E293B] rounded-2xl p-8 border border-gray-100 dark:border-gray-800 flex flex-col md:flex-row items-center justify-between"
        >
          <div className="flex items-center mb-6 md:mb-0">
            <div className="p-3 bg-white dark:bg-[#0B1120] rounded-xl shadow-sm mr-4">
              <Terminal className="text-primary-600 dark:text-primary-500 w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Core Strengths</h3>
          </div>
          
          <div className="flex flex-wrap gap-3 justify-center md:justify-end flex-1 ml-0 md:ml-8">
            {strengths.map((skill, index) => (
              <span 
                key={index} 
                className="px-4 py-2 bg-white dark:bg-[#0B1120] text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium shadow-sm border border-gray-100 dark:border-gray-800"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CodingProfiles;
