'use client';

import { useState } from 'react';
import { AppShell } from './components/AppShell';
import { Dashboard } from './components/Dashboard';
import { SampleLibrary } from './components/SampleLibrary';
import { ProjectsView } from './components/ProjectsView';

export default function Home() {
  const [activeView, setActiveView] = useState('dashboard');

  const renderContent = () => {
    switch (activeView) {
      case 'discover':
        return <SampleLibrary />;
      case 'projects':
        return <ProjectsView />;
      case 'library':
        return <SampleLibrary />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Navigation Pills */}
        <div className="flex items-center space-x-1 bg-surface rounded-lg p-1">
          {[
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'discover', label: 'Discover' },
            { id: 'projects', label: 'Projects' },
            { id: 'library', label: 'My Library' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`flex-1 px-4 py-2 text-sm font-medium rounded-md transition-default ${
                activeView === item.id
                  ? 'bg-primary text-white'
                  : 'text-muted hover:text-text hover:bg-bg/50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {renderContent()}
      </div>
    </AppShell>
  );
}
