'use client';

import { Calendar, FileText, Users } from 'lucide-react';
import { Project } from '@/app/types';
import { Button } from './ui/Button';
import { Tag } from './ui/Tag';

interface ProjectListItemProps {
  project: Project;
  onView?: (project: Project) => void;
  onEdit?: (project: Project) => void;
}

export function ProjectListItem({ project, onView, onEdit }: ProjectListItemProps) {
  const getClearanceStatusColor = (status: string) => {
    switch (status) {
      case 'all-cleared': return 'success';
      case 'partial': return 'warning';
      case 'pending': return 'warning';
      default: return 'default';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card hover:shadow-lg transition-default">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-headline mb-1">{project.projectName}</h3>
          <p className="text-body text-muted mb-3 line-clamp-2">{project.description}</p>
          <div className="flex items-center space-x-2">
            <Tag color={getClearanceStatusColor(project.clearanceStatus)}>
              {project.clearanceStatus.replace('-', ' ')}
            </Tag>
            <Tag>
              <Users className="w-3 h-3 mr-1" />
              {project.samplesUsed.length} samples
            </Tag>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-caption text-muted mb-4">
        <div className="flex items-center space-x-1">
          <Calendar className="w-3 h-3" />
          <span>Created {formatDate(project.createdAt)}</span>
        </div>
        {project.releaseDate && (
          <div className="flex items-center space-x-1">
            <span>Release {formatDate(project.releaseDate)}</span>
          </div>
        )}
      </div>

      <div className="flex items-center space-x-2">
        <Button variant="outline" onClick={() => onView?.(project)} className="flex-1">
          <FileText className="w-4 h-4 mr-2" />
          View Details
        </Button>
        <Button variant="primary" onClick={() => onEdit?.(project)} className="flex-1">
          Manage
        </Button>
      </div>
    </div>
  );
}
