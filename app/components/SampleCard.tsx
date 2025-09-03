'use client';

import { Play, Download, FileText, Clock } from 'lucide-react';
import { Sample } from '@/app/types';
import { Button } from './ui/Button';
import { Tag } from './ui/Tag';

interface SampleCardProps {
  sample: Sample;
  variant?: 'default' | 'compact';
  onPlay?: (sample: Sample) => void;
  onAddToProject?: (sample: Sample) => void;
  onViewDetails?: (sample: Sample) => void;
}

export function SampleCard({ 
  sample, 
  variant = 'default',
  onPlay,
  onAddToProject,
  onViewDetails 
}: SampleCardProps) {
  const getClearanceStatusColor = (status: string) => {
    switch (status) {
      case 'cleared': return 'success';
      case 'pending': return 'warning';
      case 'denied': return 'danger';
      default: return 'default';
    }
  };

  const getLicenseTypeColor = (type: string) => {
    switch (type) {
      case 'royalty-free': return 'success';
      case 'pre-cleared': return 'warning';
      case 'clearance-required': return 'danger';
      default: return 'default';
    }
  };

  if (variant === 'compact') {
    return (
      <div className="bg-surface rounded-lg p-4 shadow-card hover:shadow-lg transition-default">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h3 className="text-body font-semibold truncate">{sample.title}</h3>
            <p className="text-caption text-muted truncate">{sample.artist}</p>
          </div>
          <div className="flex items-center space-x-2 ml-4">
            <Button size="sm" variant="outline" onClick={() => onPlay?.(sample)}>
              <Play className="w-3 h-3" />
            </Button>
            <Button size="sm" variant="primary" onClick={() => onAddToProject?.(sample)}>
              Add
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-lg p-6 shadow-card hover:shadow-lg transition-default">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-headline mb-1">{sample.title}</h3>
          <p className="text-body text-muted mb-2">{sample.artist}</p>
          <div className="flex items-center space-x-2 mb-3">
            <Tag color={getLicenseTypeColor(sample.licenseType)}>
              {sample.licenseType.replace('-', ' ')}
            </Tag>
            <Tag color={getClearanceStatusColor(sample.clearanceStatus)}>
              {sample.clearanceStatus}
            </Tag>
            <Tag>{sample.genre}</Tag>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={() => onViewDetails?.(sample)}>
          <FileText className="w-4 h-4" />
        </Button>
      </div>

      <div className="flex items-center justify-between text-caption text-muted mb-4">
        <div className="flex items-center space-x-4">
          {sample.bpm && (
            <span>{sample.bpm} BPM</span>
          )}
          {sample.duration && (
            <div className="flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>{Math.floor(sample.duration / 60)}:{String(sample.duration % 60).padStart(2, '0')}</span>
            </div>
          )}
        </div>
        {sample.clearingCost && (
          <span className="text-accent font-medium">${sample.clearingCost}</span>
        )}
      </div>

      <div className="flex items-center space-x-2">
        <Button 
          variant="outline" 
          onClick={() => onPlay?.(sample)}
          className="flex-1"
        >
          <Play className="w-4 h-4 mr-2" />
          Preview
        </Button>
        <Button 
          variant="primary" 
          onClick={() => onAddToProject?.(sample)}
          className="flex-1"
        >
          Add to Project
        </Button>
      </div>
    </div>
  );
}
