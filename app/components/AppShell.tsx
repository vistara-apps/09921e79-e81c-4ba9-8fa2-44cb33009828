'use client';

import { useState } from 'react';
import { Music, Search, FolderOpen, Settings, User, Bell } from 'lucide-react';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';
import { Button } from './ui/Button';

interface AppShellProps {
  children: React.ReactNode;
  variant?: 'default' | 'compact';
}

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  const [activeTab, setActiveTab] = useState('discover');

  const navigationItems = [
    { id: 'discover', label: 'Discover', icon: Search },
    { id: 'projects', label: 'Projects', icon: FolderOpen },
    { id: 'library', label: 'Library', icon: Music },
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-muted/20 bg-surface/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-screen-lg mx-auto px-5 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Music className="w-6 h-6 text-accent" />
                <h1 className="text-display">RemixRights</h1>
              </div>
              
              {variant === 'default' && (
                <nav className="hidden md:flex items-center space-x-1">
                  {navigationItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Button
                        key={item.id}
                        variant={activeTab === item.id ? 'primary' : 'outline'}
                        size="sm"
                        onClick={() => setActiveTab(item.id)}
                        className="flex items-center space-x-2"
                      >
                        <Icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </Button>
                    );
                  })}
                </nav>
              )}
            </div>

            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm">
                <Bell className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
              <ConnectWallet />
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      {variant === 'default' && (
        <nav className="md:hidden border-b border-muted/20 bg-surface">
          <div className="max-w-screen-lg mx-auto px-5 py-3">
            <div className="flex items-center space-x-1">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Button
                    key={item.id}
                    variant={activeTab === item.id ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => setActiveTab(item.id)}
                    className="flex-1 flex items-center justify-center space-x-1"
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-xs">{item.label}</span>
                  </Button>
                );
              })}
            </div>
          </div>
        </nav>
      )}

      {/* Main Content */}
      <main className="max-w-screen-lg mx-auto px-5 py-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-muted/20 bg-surface/30 mt-12">
        <div className="max-w-screen-lg mx-auto px-5 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Music className="w-5 h-5 text-accent" />
              <span className="text-caption text-muted">RemixRights</span>
            </div>
            <p className="text-caption text-muted">
              Clear Samples, Create Freely.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
