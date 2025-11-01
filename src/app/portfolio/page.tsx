"use client";

import { useState, useEffect } from "react";

interface Project {
  id: string;
  title: string;
  client: string;
  description: string;
  completed: string;
  projectType: string;
  images?: string[];
}

const getProjectIcon = (projectType: string) => {
  switch (projectType) {
    case 'kitchen':
      return (
        <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V4A2,2 0 0,0 18,2M18,20H6V4H18V20Z"/>
        </svg>
      );
    case 'bathroom':
      return (
        <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
          <path d="M2,5V3H4V5H5V7H3V5H2M6,3H18V5H20V17H18V19H16V17H8V19H6V17H4V7H6V3M8,7V15H16V7H8Z"/>
        </svg>
      );
    case 'addition':
      return (
        <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
          <path d="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z"/>
        </svg>
      );
    case 'custom-home':
      return (
        <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12,3L2,12H5V20H9V12H15V20H19V12H22L12,3M12,5.7L17,10V18H17V10H15V18H9V10H7V18H7V10L12,5.7Z"/>
        </svg>
      );
    case 'basement':
      return (
        <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
          <path d="M21,8V7L12,2L3,7V8H4V18H2V20H22V18H20V8H21M18,18H15V10H18V18M13,18H11V10H13V18M9,18H6V10H9V18Z"/>
        </svg>
      );
    case 'outdoor':
      return (
        <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M19,19H5V5H19V19M17,12H15V17H17V12M13,7H11V17H13V7M9,10H7V17H9V10Z"/>
        </svg>
      );
    default:
      return (
        <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
          <path d="M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z"/>
        </svg>
      );
  }
};

export default function Portfolio() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const savedProjects = localStorage.getItem('totalConstruction_projects');
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects));
    }
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black p-8">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black tracking-wider text-white mb-6">
            OUR WORK
          </h1>
          <p className="text-xl text-gray-400 font-medium max-w-2xl mx-auto">
            Recent residential projects showcasing our commitment to quality craftsmanship and homeowner satisfaction.
          </p>
        </div>

        {projects.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <div key={project.id} className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-lg overflow-hidden shadow-2xl hover:scale-105 transition-transform duration-300">
                  <div className="h-48 bg-gradient-to-r from-gray-700 to-gray-800 flex items-center justify-center overflow-hidden">
                    {project.images && project.images.length > 0 ? (
                      <img
                        src={project.images[0]}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      getProjectIcon(project.projectType)
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-black text-white mb-2 tracking-wide">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 font-medium mb-2">Client: {project.client}</p>
                    <p className="text-gray-300 mb-4">{project.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500 font-medium">Completed: {project.completed}</span>
                      <div className="flex space-x-2">
                        {project.images && project.images.length > 1 && (
                          <span className="text-xs text-gray-400 bg-gray-700 px-2 py-1 rounded">
                            {project.images.length} photos
                          </span>
                        )}
                        <button className="bg-gradient-to-r from-gray-600 to-gray-800 hover:from-gray-500 hover:to-gray-700 text-white font-bold py-2 px-4 rounded transition-all duration-300">
                          VIEW
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-16">
              <a
                href="/contact"
                className="inline-block bg-gradient-to-r from-gray-600 to-gray-800 hover:from-gray-500 hover:to-gray-700 text-white font-black py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 text-lg tracking-wide shadow-2xl"
              >
                START YOUR PROJECT
              </a>
            </div>
          </>
        ) : (
          // Empty state for when no projects exist yet
          <div className="text-center py-20">
            <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-lg p-12 shadow-2xl max-w-2xl mx-auto">
              <svg className="w-24 h-24 text-gray-600 mx-auto mb-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12,2A2,2 0 0,1 14,4C14,4.74 13.6,5.39 13,5.73V7H14A7,7 0 0,1 21,14H22A1,1 0 0,1 23,15V18A1,1 0 0,1 22,19H21V20A2,2 0 0,1 19,22H5A2,2 0 0,1 3,20V19H2A1,1 0 0,1 1,18V15A1,1 0 0,1 2,14H3A7,7 0 0,1 10,7H11V5.73C10.4,5.39 10,4.74 10,4A2,2 0 0,1 12,2M12,4A0.5,0.5 0 0,0 11.5,4.5A0.5,0.5 0 0,0 12,5A0.5,0.5 0 0,0 12.5,4.5A0.5,0.5 0 0,0 12,4M5,9H19A5,5 0 0,0 14,14H10A5,5 0 0,0 5,9Z"/>
              </svg>
              <h3 className="text-2xl font-black text-white mb-4 tracking-wide">
                PORTFOLIO COMING SOON
              </h3>
              <p className="text-gray-400 font-medium mb-8 text-lg">
                We're currently working on exciting residential projects that will be showcased here soon. 
                Check back to see our completed work!
              </p>
              <a
                href="/contact"
                className="inline-block bg-gradient-to-r from-gray-600 to-gray-800 hover:from-gray-500 hover:to-gray-700 text-white font-black py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 tracking-wide"
              >
                START YOUR PROJECT TODAY
              </a>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}