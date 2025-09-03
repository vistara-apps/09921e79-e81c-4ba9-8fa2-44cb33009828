'use client';

import { useState } from 'react';
import { BarChart3, TrendingUp, Clock, Shield } from 'lucide-react';
import { Button } from './ui/Button';
import { Tag } from './ui/Tag';

interface DashboardStats {
  totalSamples: number;
  clearedSamples: number;
  pendingClearances: number;
  monthlyCost: number;
}

export function Dashboard() {
  const [stats] = useState<DashboardStats>({
    totalSamples: 85,
    clearedSamples: 72,
    pendingClearances: 3,
    monthlyCost: 450,
  });

  const clearanceRate = Math.round((stats.clearedSamples / stats.totalSamples) * 100);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-display mb-2">Welcome back!</h1>
          <p className="text-body text-muted">Here's your sample clearance overview</p>
        </div>
        <div className="text-right">
          <p className="text-caption text-muted">Clearance Rate</p>
          <p className="text-display text-accent">{clearanceRate}%</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-surface rounded-lg p-6 shadow-card">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2 bg-primary/20 rounded-lg">
              <BarChart3 className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-caption text-muted">Total Samples</p>
              <p className="text-headline">{stats.totalSamples}</p>
            </div>
          </div>
          <p className="text-caption text-muted">Your sample library</p>
        </div>

        <div className="bg-surface rounded-lg p-6 shadow-card">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2 bg-green-500/20 rounded-lg">
              <Shield className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-caption text-muted">Cleared Samples</p>
              <p className="text-headline">{stats.clearedSamples}</p>
            </div>
          </div>
          <p className="text-caption text-muted">Ready to use</p>
        </div>

        <div className="bg-surface rounded-lg p-6 shadow-card">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2 bg-yellow-500/20 rounded-lg">
              <Clock className="w-5 h-5 text-yellow-400" />
            </div>
            <div>
              <p className="text-caption text-muted">Pending Clearances</p>
              <p className="text-headline">{stats.pendingClearances}</p>
            </div>
          </div>
          <p className="text-caption text-muted">In progress</p>
        </div>

        <div className="bg-surface rounded-lg p-6 shadow-card">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2 bg-accent/20 rounded-lg">
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-caption text-muted">Monthly Spend</p>
              <p className="text-headline">${stats.monthlyCost}</p>
            </div>
          </div>
          <p className="text-caption text-muted">Clearance costs</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <h3 className="text-headline mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button variant="primary" className="justify-start">
            Discover New Samples
          </Button>
          <Button variant="outline" className="justify-start">
            Check Clearance Status
          </Button>
          <Button variant="outline" className="justify-start">
            Request Clearance
          </Button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <h3 className="text-headline mb-4">Recent Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-3 border-b border-muted/10 last:border-b-0">
            <div>
              <p className="text-body">Clearance approved for "Funky Drummer Break"</p>
              <p className="text-caption text-muted">2 hours ago</p>
            </div>
            <Tag color="success">Cleared</Tag>
          </div>
          
          <div className="flex items-center justify-between py-3 border-b border-muted/10 last:border-b-0">
            <div>
              <p className="text-body">Added 3 samples to "Urban Heat" project</p>
              <p className="text-caption text-muted">1 day ago</p>
            </div>
            <Tag>Updated</Tag>
          </div>
          
          <div className="flex items-center justify-between py-3 border-b border-muted/10 last:border-b-0">
            <div>
              <p className="text-body">Clearance request submitted for "Apache Break"</p>
              <p className="text-caption text-muted">2 days ago</p>
            </div>
            <Tag color="warning">Pending</Tag>
          </div>
        </div>
      </div>

      {/* Usage Chart Placeholder */}
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-headline">Sample Usage Trend</h3>
          <Tag>Last 6 months</Tag>
        </div>
        <div className="h-48 bg-bg/50 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <BarChart3 className="w-8 h-8 text-muted mx-auto mb-2" />
            <p className="text-caption text-muted">Chart visualization would go here</p>
          </div>
        </div>
      </div>
    </div>
  );
}
