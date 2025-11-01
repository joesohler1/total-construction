"use client";

import { useState } from "react";

export default function ProjectStatus() {
  const [projectId, setProjectId] = useState("");
  const [showStatus, setShowStatus] = useState(false);

  // Mock project data - in a real app this would come from a database
  const mockProject = {
    id: "TC-2024-001",
    client: "Johnson Family",
    project: "Kitchen Renovation",
    status: "In Progress",
    progress: 65,
    position: 3,
    estimatedCompletion: "December 15, 2024",
    currentPhase: "Electrical & Plumbing",
    updates: [
      { date: "2024-10-28", message: "Demolition completed ahead of schedule" },
      { date: "2024-10-25", message: "Started electrical rough-in work" },
      { date: "2024-10-22", message: "Permits approved, beginning demolition" },
      { date: "2024-10-20", message: "Project initiated, materials ordered" },
    ]
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (projectId.trim()) {
      setShowStatus(true);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black p-8">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black tracking-wider text-white mb-4">
            PROJECT STATUS
          </h1>
          <p className="text-xl text-gray-400 font-medium">
            Track your construction project progress in real-time
          </p>
        </div>

        {!showStatus ? (
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-lg p-8 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="projectId" className="block text-lg font-bold text-gray-300 mb-3">
                  Enter Your Project ID
                </label>
                <input
                  type="text"
                  id="projectId"
                  value={projectId}
                  onChange={(e) => setProjectId(e.target.value)}
                  placeholder="e.g., TC-2024-001"
                  className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white font-mono text-lg focus:border-gray-400 focus:outline-none transition-colors"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-gray-600 to-gray-800 hover:from-gray-500 hover:to-gray-700 text-white font-black py-4 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 text-lg tracking-wide"
              >
                CHECK STATUS
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Project Overview */}
            <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-lg p-6 shadow-2xl">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-black text-white mb-2">{mockProject.project}</h2>
                  <p className="text-gray-400 font-medium">Client: {mockProject.client}</p>
                  <p className="text-gray-400 font-medium">Project ID: {mockProject.id}</p>
                </div>
                <div className="text-right">
                  <span className="inline-block bg-gradient-to-r from-green-600 to-green-800 text-white px-4 py-2 rounded-full font-bold text-sm">
                    {mockProject.status}
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex justify-between text-sm font-bold text-gray-300 mb-2">
                  <span>Progress</span>
                  <span>{mockProject.progress}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-4">
                  <div 
                    className="bg-gradient-to-r from-gray-400 to-white h-4 rounded-full transition-all duration-500"
                    style={{ width: `${mockProject.progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-gray-400 font-medium">Current Phase</p>
                  <p className="text-white font-bold">{mockProject.currentPhase}</p>
                </div>
                <div>
                  <p className="text-gray-400 font-medium">Queue Position</p>
                  <p className="text-white font-bold">#{mockProject.position}</p>
                </div>
                <div>
                  <p className="text-gray-400 font-medium">Est. Completion</p>
                  <p className="text-white font-bold">{mockProject.estimatedCompletion}</p>
                </div>
              </div>
            </div>

            {/* Recent Updates */}
            <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-lg p-6 shadow-2xl">
              <h3 className="text-2xl font-black text-white mb-6">RECENT UPDATES</h3>
              <div className="space-y-4">
                {mockProject.updates.map((update, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 bg-black rounded-lg">
                    <div className="w-3 h-3 bg-gradient-to-r from-gray-400 to-white rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="text-gray-400 font-medium text-sm">{update.date}</p>
                      <p className="text-white font-medium">{update.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setShowStatus(false)}
              className="w-full bg-gradient-to-r from-gray-700 to-gray-900 hover:from-gray-600 hover:to-gray-800 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300"
            >
              CHECK ANOTHER PROJECT
            </button>
          </div>
        )}
      </div>
    </main>
  );
}