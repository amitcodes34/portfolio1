import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ShieldCheck, Activity, FileText, Car } from 'lucide-react';
import { Github } from './Icons';

const Projects = () => {
  const projects = [
    {
      title: "Anti-Spoofing Face Recognition System",
      description: "A real-time face recognition system featuring anti-spoofing techniques. Designed to distinguish between genuine faces and presentation attacks for high-security environments.",
      highlights: [
        "Achieved 95%+ accuracy",
        "Used YOLOv5, OpenCV, and Dlib",
        "Trained on a 15K+ dataset"
      ],
      icon: <ShieldCheck className="w-8 h-8 text-primary-500" />,
      github: "https://github.com/amitcodes34/face"
    },
    {
      title: "Hospital Management System",
      description: "A full-stack MERN application that streamlines hospital operations. Built robust REST APIs to manage appointments, billing, and patient records securely.",
      highlights: [
        "Implemented authentication & RBAC",
        "Managed patient records & billing",
        "Developed full REST APIs"
      ],
      icon: <Activity className="w-8 h-8 text-green-500" />,
      github: "https://github.com/amitcodes34/Hospital_Management_System.git"
    },
    {
      title: "AI-Powered Resume Screener",
      description: "A comprehensive hiring application integrating Google's Gemini API for LLM-based resume insights. Features automated text extraction from PDFs and scalable resume ranking via FastAPI.",
      highlights: [
        "LLM-based resume analysis",
        "Automated PDF text extraction",
        "Built securely with FastAPI"
      ],
      icon: <FileText className="w-8 h-8 text-blue-500" />,
      github: "https://github.com/amitcodes34/Ai-Powered-Resume-Screener"
    },
    {
      title: "Car Rental System",
      description: "A full-fledged Car Rental application with secure role-based access control, integrated inventory management, and a seamless vehicle booking workflow.",
      highlights: [
        "Role-based access control",
        "Vehicle inventory management",
        "End-to-end booking logic"
      ],
      icon: <Car className="w-8 h-8 text-orange-500" />,
      github: "https://github.com/amitcodes34/Rental-car"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white dark:bg-[#0f172a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-primary-600 rounded-full mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              key={index}
              className="bg-gray-50 dark:bg-[#1E293B] rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col"
            >
              <div className="p-8 flex-grow">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-white dark:bg-[#0B1120] rounded-xl shadow-sm">
                    {project.icon}
                  </div>
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                  >
                    <Github size={24} />
                  </a>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-primary-600 dark:group-hover:text-primary-500 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-6 line-clamp-3">
                  {project.description}
                </p>

                <ul className="space-y-2 mb-8">
                  {project.highlights.map((highlight, hIndex) => (
                    <li key={hIndex} className="flex items-center text-sm text-gray-700 dark:text-gray-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mr-3"></div>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="px-8 py-5 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-[#0B1120]/50 flex justify-between items-center group-hover:bg-primary-50 dark:group-hover:bg-primary-900/10 transition-colors">
                <span className="text-sm font-semibold text-primary-600 dark:text-primary-500">View Source</span>
                <ExternalLink size={18} className="text-primary-600 dark:text-primary-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
