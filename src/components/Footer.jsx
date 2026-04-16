import React from 'react';
import { Terminal, Heart } from 'lucide-react';
import { Github, Linkedin } from './Icons';

const Footer = () => {
  return (
    <footer className="bg-gray-50 dark:bg-[#0B1120] border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center">
          <div className="flex items-center mb-6">
             <Terminal className="text-primary-600 dark:text-primary-500 w-8 h-8 mr-2" />
             <span className="font-bold text-xl tracking-tight text-gray-900 dark:text-white">AmitCodes</span>
          </div>
          
          <div className="flex space-x-6 mb-8">
            <a href="https://github.com/amitcodes34" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
              <span className="sr-only">GitHub</span>
              <Github className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-500 transition-colors">
              <span className="sr-only">LinkedIn</span>
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
          
          <p className="text-center text-sm text-gray-500 dark:text-gray-400 flex items-center">
            &copy; {new Date().getFullYear()} Amit Kumar. Built with React & Tailwind <Heart className="inline w-4 h-4 text-red-500 mx-1" />
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
