'use client';

import { useState, useEffect } from 'react';
import { Plus, Search } from 'lucide-react';
import { Project } from '@/app/types';
import { ProjectListItem } from './ProjectListItem';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Modal } from './ui/Modal';

// Mock data for demonstration
const mockProjects: Project[] = [
  {
    projectId: '1',
    userId: '1',
    projectName: 'Summer Vibes Remix',
    description: 'A chill remix incorporating tropical house elements with classic funk samples.',
    samplesUsed: ['1', '3'],
    clearanceStatus: 'all-cleared',
    releaseDate: '2024-06-15',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-20T14:45:00Z',
  },
  {
    projectId: '2',
    userId: '1',
    projectName: 'Urban Heat',
    description: 'Hip-hop influenced track with heavy drum breaks and synthesized basslines.',
    samplesUsed: ['2'],
    clearanceStatus: 'pending',
    createdAt: '2024-02-01T09:15:00Z',
    updatedAt: '2024-02-03T16:20:00Z',
  },
  {
    projectId: '3',
    userId: '1',
    projectName: 'Retro Future',
    description: 'An experimental electronic piece blending vintage samples with futuristic production.',
    samplesUsed: ['1', '2', '3'],
    clearanceStatus: 'partial',
    createdAt: '2024-02-10T11:45:00Z',
    updatedAt: '2024-02-12T08:30:00Z',
  }
];

export function ProjectsView() {
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>(mockProjects);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectDescription, setNewProjectDescription] = useState('');

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredProjects(projects);
    } else {
      const filtered = projects.filter(project =>
        project.projectName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredProjects(filtered);
    }
  }, [searchQuery, projects]);

  const handleCreateProject = () => {
    if (!newProjectName.trim()) return;

    const newProject: Project = {
      projectId: String(Date.now()),
      userId: '1', // This would come from auth context
      projectName: newProjectName.trim(),
      description: newProjectDescription.trim(),
      samplesUsed: [],
      clearanceStatus: 'unknown',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setProjects([newProject, ...projects]);
    setNewProjectName('');
    setNewProjectDescription('');
    setShowNewProjectModal(false);
  };

  const handleViewProject = (project: Project) => {
    console.log('Viewing project:', project.projectName);
    alert(`Opening project: ${project.projectName}`);
  };

  const handleEditProject = (project: Project) => {
    console.log('Editing project:', project.projectName);
    alert(`Editing project: ${project.projectName}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-display">My Projects</h2>
        <Button variant="primary" onClick={() => setShowNewProjectModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          New Project
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted" />
        <Input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search projects..."
          className="pl-10"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map(project => (
          <ProjectListItem
            key={project.projectId}
            project={project}
            onView={handleViewProject}
            onEdit={handleEditProject}
          />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <p className="text-body text-muted mb-4">
            {searchQuery ? 'No projects found matching your search' : 'No projects yet'}
          </p>
          <Button variant="primary" onClick={() => setShowNewProjectModal(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Create Your First Project
          </Button>
        </div>
      )}

      {/* New Project Modal */}
      <Modal
        isOpen={showNewProjectModal}
        onClose={() => setShowNewProjectModal(false)}
        title="Create New Project"
      >
        <div className="space-y-4">
          <Input
            label="Project Name"
            value={newProjectName}
            onChange={(e) => setNewProjectName(e.target.value)}
            placeholder="Enter project name..."
          />
          
          <div>
            <label className="block text-caption text-muted mb-1">
              Description (optional)
            </label>
            <textarea
              value={newProjectDescription}
              onChange={(e) => setNewProjectDescription(e.target.value)}
              placeholder="Describe your project..."
              rows={3}
              className="w-full px-3 py-2 rounded-lg border border-muted/30 bg-surface text-text placeholder-muted/60 transition-default focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary resize-none"
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <Button 
              variant="outline" 
              onClick={() => setShowNewProjectModal(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button 
              variant="primary" 
              onClick={handleCreateProject}
              disabled={!newProjectName.trim()}
              className="flex-1"
            >
              Create Project
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
