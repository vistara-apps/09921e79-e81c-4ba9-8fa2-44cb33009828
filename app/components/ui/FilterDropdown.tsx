'use client';

import { useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { Button } from './Button';
import { Input } from './Input';
import { FilterOptions } from '@/app/types';

interface FilterDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyFilters: (filters: FilterOptions) => void;
  currentFilters: FilterOptions;
}

export function FilterDropdown({ isOpen, onClose, onApplyFilters, currentFilters }: FilterDropdownProps) {
  const [filters, setFilters] = useState<FilterOptions>(currentFilters);

  const handleApply = () => {
    onApplyFilters(filters);
    onClose();
  };

  const handleClear = () => {
    setFilters({});
    onApplyFilters({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="absolute top-full left-0 right-0 mt-2 bg-surface rounded-lg shadow-modal border border-muted/20 p-4 z-10">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-headline">Filter Samples</h3>
        <Button variant="outline" size="sm" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-caption text-muted mb-2">Genre</label>
          <select
            value={filters.genre || ''}
            onChange={(e) => setFilters({ ...filters, genre: e.target.value || undefined })}
            className="w-full px-3 py-2 rounded-lg border border-muted/30 bg-surface text-text"
          >
            <option value="">All Genres</option>
            <option value="hip-hop">Hip Hop</option>
            <option value="electronic">Electronic</option>
            <option value="rock">Rock</option>
            <option value="jazz">Jazz</option>
            <option value="funk">Funk</option>
            <option value="soul">Soul</option>
          </select>
        </div>

        <div>
          <label className="block text-caption text-muted mb-2">License Type</label>
          <select
            value={filters.licenseType || ''}
            onChange={(e) => setFilters({ ...filters, licenseType: e.target.value || undefined })}
            className="w-full px-3 py-2 rounded-lg border border-muted/30 bg-surface text-text"
          >
            <option value="">All Types</option>
            <option value="royalty-free">Royalty Free</option>
            <option value="pre-cleared">Pre-cleared</option>
            <option value="clearance-required">Clearance Required</option>
          </select>
        </div>

        <div>
          <label className="block text-caption text-muted mb-2">Clearance Status</label>
          <select
            value={filters.clearanceStatus || ''}
            onChange={(e) => setFilters({ ...filters, clearanceStatus: e.target.value || undefined })}
            className="w-full px-3 py-2 rounded-lg border border-muted/30 bg-surface text-text"
          >
            <option value="">All Status</option>
            <option value="cleared">Cleared</option>
            <option value="pending">Pending</option>
            <option value="unknown">Unknown</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Input
            type="number"
            placeholder="Min BPM"
            value={filters.bpm?.min || ''}
            onChange={(e) => setFilters({ 
              ...filters, 
              bpm: { 
                ...filters.bpm, 
                min: parseInt(e.target.value) || 0 
              } 
            })}
          />
          <Input
            type="number"
            placeholder="Max BPM"
            value={filters.bpm?.max || ''}
            onChange={(e) => setFilters({ 
              ...filters, 
              bpm: { 
                ...filters.bpm, 
                max: parseInt(e.target.value) || 200 
              } 
            })}
          />
        </div>
      </div>

      <div className="flex justify-between mt-6">
        <Button variant="outline" onClick={handleClear}>
          Clear All
        </Button>
        <Button variant="primary" onClick={handleApply}>
          Apply Filters
        </Button>
      </div>
    </div>
  );
}
