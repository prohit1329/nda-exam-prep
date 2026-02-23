"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { BarChart3, Loader2, Save, Users, ShoppingCart, UserCheck } from 'lucide-react';

export function StatsEditor() {
  const [stats, setStats] = useState({
    visitors: 0,
    purchases: 0,
    active_users: 0,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/fake-stats');
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    try {
      const response = await fetch('/api/admin/fake-stats', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('bearer_token')}`
        },
        body: JSON.stringify(stats),
      });

      if (response.ok) {
        setMessage('Statistics updated successfully!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage('Failed to update statistics');
      }
    } catch (error) {
      console.error('Error updating stats:', error);
      setMessage('An error occurred');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center py-8"><Loader2 className="w-6 h-6 animate-spin" /></div>;
  }

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/20 dark:to-blue-900/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-5 h-5 text-blue-600" />
            <h4 className="font-semibold">Visitors</h4>
          </div>
          <p className="text-3xl font-bold text-blue-600">{stats.visitors.toLocaleString()}</p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950/20 dark:to-green-900/20 rounded-lg p-6 border border-green-200 dark:border-green-800">
          <div className="flex items-center gap-3 mb-2">
            <ShoppingCart className="w-5 h-5 text-green-600" />
            <h4 className="font-semibold">Purchases</h4>
          </div>
          <p className="text-3xl font-bold text-green-600">{stats.purchases.toLocaleString()}</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/20 dark:to-purple-900/20 rounded-lg p-6 border border-purple-200 dark:border-purple-800">
          <div className="flex items-center gap-3 mb-2">
            <UserCheck className="w-5 h-5 text-purple-600" />
            <h4 className="font-semibold">Active Users</h4>
          </div>
          <p className="text-3xl font-bold text-purple-600">{stats.active_users.toLocaleString()}</p>
        </div>
      </div>

      <div className="bg-muted/50 rounded-lg p-6">
        <h3 className="font-semibold text-lg mb-4">Edit Platform Statistics</h3>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="visitors">Total Visitors</Label>
              <Input
                id="visitors"
                type="number"
                value={stats.visitors}
                onChange={(e) => setStats({ ...stats, visitors: parseInt(e.target.value) || 0 })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="purchases">Total Purchases</Label>
              <Input
                id="purchases"
                type="number"
                value={stats.purchases}
                onChange={(e) => setStats({ ...stats, purchases: parseInt(e.target.value) || 0 })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="active_users">Active Users</Label>
              <Input
                id="active_users"
                type="number"
                value={stats.active_users}
                onChange={(e) => setStats({ ...stats, active_users: parseInt(e.target.value) || 0 })}
                required
              />
            </div>
          </div>

          {message && (
            <div className={`p-3 rounded-md text-sm ${
              message.includes('success') 
                ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' 
                : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
            }`}>
              {message}
            </div>
          )}

          <Button type="submit" disabled={saving} className="w-full">
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Update Statistics
              </>
            )}
          </Button>
        </form>
      </div>

      <div className="bg-yellow-50 dark:bg-yellow-950/20 rounded-lg p-4 border border-yellow-200 dark:border-yellow-800">
        <p className="text-sm text-yellow-800 dark:text-yellow-400">
          <strong>Note:</strong> These statistics are for display purposes only and will be shown on the homepage to simulate platform engagement.
        </p>
      </div>
    </div>
  );
}