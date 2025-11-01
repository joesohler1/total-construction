"use client";

import { useState, useEffect } from "react";

interface Project {
  id: string;
  title: string;
  client: string;
  description: string;
  completed: string;
  projectType: string;
  images: string[];
}

export default function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [projects, setProjects] = useState<Project[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    client: '',
    description: '',
    completed: '',
    projectType: 'kitchen'
  });
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);

  // Simple password - in production, this should be more secure
  const ADMIN_PASSWORD = "totalconstruction2024";

  // Check if already authenticated
  useEffect(() => {
    const authStatus = sessionStorage.getItem('totalConstruction_auth');
    if (authStatus === 'authenticated') {
      setIsAuthenticated(true);
    }
  }, []);

  // Load projects from localStorage on component mount
  useEffect(() => {
    if (isAuthenticated) {
      const savedProjects = localStorage.getItem('totalConstruction_projects');
      if (savedProjects) {
        setProjects(JSON.parse(savedProjects));
      }
    }
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem('totalConstruction_auth', 'authenticated');
      setLoginError('');
    } else {
      setLoginError('Incorrect password. Please try again.');
      setPassword('');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('totalConstruction_auth');
    setPassword('');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newImages: string[] = [];
    
    Array.from(files).forEach((file) => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            newImages.push(event.target.result as string);
            setUploadedImages(prev => [...prev, event.target!.result as string]);
          }
        };
        reader.readAsDataURL(file);
      }
    });
  };

  const removeImage = (indexToRemove: number) => {
    setUploadedImages(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  // Save projects to localStorage whenever projects change
  const saveProjects = (updatedProjects: Project[]) => {
    setProjects(updatedProjects);
    localStorage.setItem('totalConstruction_projects', JSON.stringify(updatedProjects));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingProject) {
      // Update existing project
      const updatedProjects = projects.map(p => 
        p.id === editingProject.id 
          ? { ...editingProject, ...formData, images: uploadedImages }
          : p
      );
      saveProjects(updatedProjects);
    } else {
      // Add new project
      const newProject: Project = {
        id: Date.now().toString(),
        ...formData,
        images: uploadedImages
      };
      saveProjects([...projects, newProject]);
    }

    // Reset form
    setFormData({
      title: '',
      client: '',
      description: '',
      completed: '',
      projectType: 'kitchen'
    });
    setUploadedImages([]);
    setIsEditing(false);
    setEditingProject(null);
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      client: project.client,
      description: project.description,
      completed: project.completed,
      projectType: project.projectType
    });
    setUploadedImages(project.images || []);
    setIsEditing(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      const updatedProjects = projects.filter(p => p.id !== id);
      saveProjects(updatedProjects);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const resetForm = () => {
    setFormData({
      title: '',
      client: '',
      description: '',
      completed: '',
      projectType: 'kitchen'
    });
    setUploadedImages([]);
    setIsEditing(false);
    setEditingProject(null);
  };

  // Login Screen
  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black flex items-center justify-center p-8">
        <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-lg p-8 shadow-2xl max-w-md w-full">
          <div className="text-center mb-8">
            <svg className="w-16 h-16 bg-gradient-to-r from-gray-400 to-white rounded-lg mx-auto mb-4 flex items-center justify-center p-3" fill="currentColor" viewBox="0 0 24 24">
              <path className="text-black" d="M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z"/>
            </svg>
            <h1 className="text-3xl font-black tracking-wider text-white mb-2">
              ADMIN ACCESS
            </h1>
            <p className="text-gray-400 font-medium">
              Enter password to manage projects
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-gray-300 font-bold mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white focus:border-gray-400 focus:outline-none transition-colors"
                placeholder="Enter admin password"
                required
              />
              {loginError && (
                <p className="text-red-400 text-sm mt-2 font-medium">{loginError}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-gray-600 to-gray-800 hover:from-gray-500 hover:to-gray-700 text-white font-black py-3 px-6 rounded-lg transition-all duration-300 tracking-wide"
            >
              LOGIN
            </button>
          </form>

          <div className="mt-6 text-center">
            <a
              href="/"
              className="text-gray-400 hover:text-white font-medium transition-colors"
            >
              ← Back to Website
            </a>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black p-8">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-5xl font-black tracking-wider text-white mb-6">
                ADMIN PANEL
              </h1>
              <p className="text-xl text-gray-400 font-medium">
                Manage your portfolio projects
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-500 text-white font-bold py-2 px-4 rounded transition-colors"
            >
              LOGOUT
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Add/Edit Project Form */}
          <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-lg p-8 shadow-2xl">
            <h2 className="text-2xl font-black text-white mb-6 tracking-wide">
              {isEditing ? 'EDIT PROJECT' : 'ADD NEW PROJECT'}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-300 font-bold mb-2">Project Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g., LUXURY KITCHEN RENOVATION"
                  className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white focus:border-gray-400 focus:outline-none transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-2">Client Name *</label>
                <input
                  type="text"
                  name="client"
                  value={formData.client}
                  onChange={handleChange}
                  placeholder="e.g., Johnson Family"
                  className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white focus:border-gray-400 focus:outline-none transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-2">Project Type *</label>
                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white focus:border-gray-400 focus:outline-none transition-colors"
                  required
                >
                  <option value="kitchen">Kitchen Renovation</option>
                  <option value="bathroom">Bathroom Remodel</option>
                  <option value="addition">Home Addition</option>
                  <option value="custom-home">Custom Home Build</option>
                  <option value="basement">Basement Finishing</option>
                  <option value="outdoor">Outdoor Living</option>
                  <option value="whole-house">Whole House Renovation</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-2">Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Brief description of the project..."
                  className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white focus:border-gray-400 focus:outline-none transition-colors resize-none"
                  required
                ></textarea>
              </div>

              <div>
                <label className="block text-gray-300 font-bold mb-2">Completion Date *</label>
                <input
                  type="text"
                  name="completed"
                  value={formData.completed}
                  onChange={handleChange}
                  placeholder="e.g., October 2024"
                  className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white focus:border-gray-400 focus:outline-none transition-colors"
                  required
                />
              </div>

              {/* Photo Upload Section */}
              <div>
                <label className="block text-gray-300 font-bold mb-2">Project Photos</label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="w-full px-4 py-3 bg-black border border-gray-600 rounded-lg text-white focus:border-gray-400 focus:outline-none transition-colors file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-gray-600 file:text-white hover:file:bg-gray-500"
                />
                
                {/* Image Previews */}
                {uploadedImages.length > 0 && (
                  <div className="mt-4">
                    <p className="text-gray-400 font-medium mb-2">Uploaded Photos ({uploadedImages.length})</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {uploadedImages.map((image, index) => (
                        <div key={index} className="relative group">
                          <img
                            src={image}
                            alt={`Project photo ${index + 1}`}
                            className="w-full h-20 object-cover rounded border border-gray-600"
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="absolute top-1 right-1 bg-red-600 hover:bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-gray-600 to-gray-800 hover:from-gray-500 hover:to-gray-700 text-white font-black py-3 px-6 rounded-lg transition-all duration-300 tracking-wide"
                >
                  {isEditing ? 'UPDATE PROJECT' : 'ADD PROJECT'}
                </button>
                {isEditing && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300"
                  >
                    CANCEL
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Projects List */}
          <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-lg p-8 shadow-2xl">
            <h2 className="text-2xl font-black text-white mb-6 tracking-wide">
              CURRENT PROJECTS ({projects.length})
            </h2>
            
            {projects.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-400 font-medium">No projects added yet.</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {projects.map((project) => (
                  <div key={project.id} className="bg-black rounded-lg p-4 border border-gray-700">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-white font-bold text-sm">{project.title}</h3>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(project)}
                          className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1 rounded text-xs font-bold transition-colors"
                        >
                          EDIT
                        </button>
                        <button
                          onClick={() => handleDelete(project.id)}
                          className="bg-red-600 hover:bg-red-500 text-white px-3 py-1 rounded text-xs font-bold transition-colors"
                        >
                          DELETE
                        </button>
                      </div>
                    </div>
                    <p className="text-gray-400 text-sm mb-1">Client: {project.client}</p>
                    <p className="text-gray-400 text-sm mb-1">Type: {project.projectType}</p>
                    <p className="text-gray-400 text-sm mb-2">Completed: {project.completed}</p>
                    <p className="text-gray-300 text-sm">{project.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="text-center mt-12">
          <a
            href="/portfolio"
            className="inline-block bg-gradient-to-r from-gray-600 to-gray-800 hover:from-gray-500 hover:to-gray-700 text-white font-black py-3 px-6 rounded-lg transition-all duration-300 tracking-wide"
          >
            VIEW PORTFOLIO
          </a>
        </div>
      </div>
    </main>
  );
}