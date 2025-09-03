'use client';

import { useState, useEffect } from 'react';
import { Sample, FilterOptions } from '@/app/types';
import { SampleCard } from './SampleCard';
import { SearchBar } from './ui/SearchBar';
import { FilterDropdown } from './ui/FilterDropdown';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';

// Mock data for demonstration
const mockSamples: Sample[] = [
  {
    sampleId: '1',
    title: 'Funky Drummer Break',
    artist: 'James Brown',
    genre: 'funk',
    licenseType: 'clearance-required',
    clearanceStatus: 'cleared',
    clearingCost: 2500,
    clearingInstructions: 'Contact publisher via ASCAP',
    storageLink: 'ipfs://QmExample1',
    bpm: 126,
    duration: 180,
    tags: ['drum break', 'classic', 'funk']
  },
  {
    sampleId: '2',
    title: 'Amen Break',
    artist: 'The Winstons',
    genre: 'rock',
    licenseType: 'royalty-free',
    clearanceStatus: 'cleared',
    clearingCost: 0,
    clearingInstructions: 'Public domain - no clearance required',
    storageLink: 'ipfs://QmExample2',
    bpm: 136,
    duration: 7,
    tags: ['drum break', 'jungle', 'dnb']
  },
  {
    sampleId: '3',
    title: 'Apache Break',
    artist: 'Incredible Bongo Band',
    genre: 'funk',
    licenseType: 'pre-cleared',
    clearanceStatus: 'cleared',
    clearingCost: 500,
    clearingInstructions: 'Pre-cleared via our licensing partner',
    storageLink: 'ipfs://QmExample3',
    bpm: 126,
    duration: 12,
    tags: ['drum break', 'hip hop', 'classic']
  }
];

export function SampleLibrary() {
  const [samples, setSamples] = useState<Sample[]>(mockSamples);
  const [filteredSamples, setFilteredSamples] = useState<Sample[]>(mockSamples);
  const [filters, setFilters] = useState<FilterOptions>({});
  const [showFilters, setShowFilters] = useState(false);
  const [selectedSample, setSelectedSample] = useState<Sample | null>(null);
  const [showSampleDetails, setShowSampleDetails] = useState(false);

  const handleSearch = (query: string) => {
    applyFilters({ ...filters, searchQuery: query });
  };

  const applyFilters = (newFilters: FilterOptions) => {
    setFilters(newFilters);
    
    let filtered = samples;

    if (newFilters.searchQuery) {
      const query = newFilters.searchQuery.toLowerCase();
      filtered = filtered.filter(sample => 
        sample.title.toLowerCase().includes(query) ||
        sample.artist.toLowerCase().includes(query) ||
        sample.genre.toLowerCase().includes(query)
      );
    }

    if (newFilters.genre) {
      filtered = filtered.filter(sample => sample.genre === newFilters.genre);
    }

    if (newFilters.licenseType) {
      filtered = filtered.filter(sample => sample.licenseType === newFilters.licenseType);
    }

    if (newFilters.clearanceStatus) {
      filtered = filtered.filter(sample => sample.clearanceStatus === newFilters.clearanceStatus);
    }

    if (newFilters.bpm) {
      filtered = filtered.filter(sample => {
        if (!sample.bpm) return false;
        const min = newFilters.bpm?.min || 0;
        const max = newFilters.bpm?.max || 300;
        return sample.bpm >= min && sample.bpm <= max;
      });
    }

    setFilteredSamples(filtered);
  };

  const handleViewDetails = (sample: Sample) => {
    setSelectedSample(sample);
    setShowSampleDetails(true);
  };

  const handleAddToProject = (sample: Sample) => {
    // This would typically open a project selection modal
    console.log('Adding sample to project:', sample.title);
    alert(`Added "${sample.title}" to your project!`);
  };

  const handlePlay = (sample: Sample) => {
    // This would play the sample preview
    console.log('Playing sample:', sample.title);
    alert(`Now playing: "${sample.title}" by ${sample.artist}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-display">Sample Library</h2>
        <p className="text-body text-muted">
          {filteredSamples.length} samples available
        </p>
      </div>

      <div className="relative">
        <SearchBar 
          onSearch={handleSearch}
          onFiltersOpen={() => setShowFilters(!showFilters)}
          placeholder="Search samples, artists, or genres..."
        />
        <FilterDropdown
          isOpen={showFilters}
          onClose={() => setShowFilters(false)}
          onApplyFilters={applyFilters}
          currentFilters={filters}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSamples.map(sample => (
          <SampleCard
            key={sample.sampleId}
            sample={sample}
            onPlay={handlePlay}
            onAddToProject={handleAddToProject}
            onViewDetails={handleViewDetails}
          />
        ))}
      </div>

      {filteredSamples.length === 0 && (
        <div className="text-center py-12">
          <p className="text-body text-muted mb-4">No samples found matching your criteria</p>
          <Button variant="outline" onClick={() => applyFilters({})}>
            Clear Filters
          </Button>
        </div>
      )}

      {/* Sample Details Modal */}
      <Modal
        isOpen={showSampleDetails}
        onClose={() => setShowSampleDetails(false)}
        title="Sample Details"
        size="lg"
      >
        {selectedSample && (
          <div className="space-y-6">
            <div>
              <h3 className="text-headline mb-2">{selectedSample.title}</h3>
              <p className="text-body text-muted mb-4">by {selectedSample.artist}</p>
              
              <div className="grid grid-cols-2 gap-4 text-caption">
                <div>
                  <span className="text-muted">Genre:</span>
                  <p className="text-text capitalize">{selectedSample.genre}</p>
                </div>
                <div>
                  <span className="text-muted">BPM:</span>
                  <p className="text-text">{selectedSample.bpm || 'Unknown'}</p>
                </div>
                <div>
                  <span className="text-muted">Duration:</span>
                  <p className="text-text">
                    {selectedSample.duration ? 
                      `${Math.floor(selectedSample.duration / 60)}:${String(selectedSample.duration % 60).padStart(2, '0')}` 
                      : 'Unknown'
                    }
                  </p>
                </div>
                <div>
                  <span className="text-muted">License Type:</span>
                  <p className="text-text capitalize">{selectedSample.licenseType.replace('-', ' ')}</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-body font-semibold mb-2">Clearance Information</h4>
              <p className="text-caption text-muted mb-2">Status: 
                <span className="text-text capitalize ml-1">{selectedSample.clearanceStatus}</span>
              </p>
              {selectedSample.clearingCost !== null && (
                <p className="text-caption text-muted mb-2">Cost: 
                  <span className="text-accent font-medium ml-1">${selectedSample.clearingCost}</span>
                </p>
              )}
              <p className="text-caption">{selectedSample.clearingInstructions}</p>
            </div>

            {selectedSample.tags && (
              <div>
                <h4 className="text-body font-semibold mb-2">Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedSample.tags.map((tag, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 bg-surface rounded text-caption"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex space-x-3 pt-4">
              <Button variant="primary" className="flex-1" onClick={() => handlePlay(selectedSample)}>
                Play Sample
              </Button>
              <Button variant="outline" className="flex-1" onClick={() => handleAddToProject(selectedSample)}>
                Add to Project
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
