import React, { useState, useMemo } from 'react';
import { Search, Trash2, Plus, Code, Folder } from 'lucide-react';

export default function App() {
  // 1. STATE MANAGEMENT
  // This is where we store our list of projects.
  const [projects, setProjects] = useState([
    {
      id: '1',
      title: 'Weather App',
      description: 'A project to learn about fetching data from a public weather API.',
      createdAt: Date.now(),
      thumbnailColor: 'bg-blue-50'
    },
    {
      id: '2',
      title: 'Budget Tracker',
      description: 'A tool to help users manage their daily expenses and savings goals.',
      createdAt: Date.now(),
      thumbnailColor: 'bg-emerald-50'
    }
  ]);

  // Input states for our form
  const [searchQuery, setSearchQuery] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');

  // 2. FILTERING LOGIC
  // We use useMemo to create a new list of projects that match the user's search.
  const filteredProjects = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return projects.filter(project => 
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query)
    );
  }, [projects, searchQuery]);

  // 3. ACTION HANDLERS
  const handleAddProject = (e) => {
    e.preventDefault(); // Prevents the browser from reloading the page
    
    if (!newTitle.trim()) return; // Stop if the user didn't type a title

    // Create a new project object
    const newProject = {
      id: Math.random().toString(36).substring(7),
      title: newTitle,
      description: newDescription,
      createdAt: Date.now(),
      thumbnailColor: 'bg-slate-50'
    };

    // Add the new project to the list
    setProjects([newProject, ...projects]);
    
    // Clear the inputs
    setNewTitle('');
    setNewDescription('');
  };

  const deleteProject = (id) => {
    // Keep all projects EXCEPT the one that matches the ID
    setProjects(projects.filter(project => project.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 text-slate-900 font-sans p-6 md:p-12">
      <div className="max-w-2xl mx-auto space-y-8">
        
        {/* Simple Header */}
        <header className="flex items-center gap-3">
          <div className="p-2 bg-indigo-600 rounded-lg shadow-sm">
            <Code className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Code Showcase</h1>
            <p className="text-gray-500 text-sm italic">Learning React step by step</p>
          </div>
        </header>

        {/* Form Section: Using a standard Card style */}
        <section className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Plus className="w-4 h-4 text-indigo-600" /> New Entry
          </h2>
          <form onSubmit={handleAddProject} className="space-y-4">
            <input
              required
              placeholder="Project Name..."
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
            <textarea
              required
              rows={2}
              placeholder="Briefly describe what you built..."
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none"
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
            />
            <button
              type="submit"
              className="w-full py-2 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 transition-colors shadow-md"
            >
              Add Project
            </button>
          </form>
        </section>

        {/* Display List Section */}
        <div className="space-y-4">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search through files..."
              className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          {/* Mapping through our list */}
          <div className="grid gap-4">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white p-5 rounded-xl border border-gray-200 flex items-center gap-5 group hover:border-indigo-300 transition-all shadow-sm"
              >
                {/* Folder Icon Placeholder */}
                <div className={`w-16 h-16 ${project.thumbnailColor} rounded-lg flex items-center justify-center shrink-0 border border-slate-100`}>
                  <Folder className="w-8 h-8 text-indigo-400/30" />
                </div>

                {/* Project Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-gray-800 text-lg truncate mb-1">{project.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">{project.description}</p>
                </div>

                {/* Actions */}
                <button 
                  onClick={() => deleteProject(project.id)}
                  className="p-2 text-gray-200 group-hover:text-red-400 hover:text-red-600 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}

            {/* What to show when nothing is found */}
            {filteredProjects.length === 0 && (
              <div className="text-center py-12 bg-white/50 rounded-xl border border-dashed border-gray-300">
                <p className="text-gray-400 font-medium italic">Empty space... Try adding a project!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
