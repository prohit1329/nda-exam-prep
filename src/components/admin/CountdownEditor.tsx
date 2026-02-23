"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar, Loader2, Save } from 'lucide-react';

export function CountdownEditor() {
  const [examDate, setExamDate] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchExamDate();
  }, []);

  const fetchExamDate = async () => {
    try {
      const response = await fetch('/api/exam-settings');
      const data = await response.json();
      
      if (data.countdownDate) {
        // Convert ISO string to datetime-local format
        const date = new Date(data.countdownDate);
        const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
          .toISOString()
          .slice(0, 16);
        setExamDate(localDate);
      }
    } catch (error) {
      console.error('Error fetching exam date:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    try {
      const response = await fetch('/api/admin/exam-settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('bearer_token')}`
        },
        body: JSON.stringify({
          countdownDate: new Date(examDate).toISOString()
        }),
      });

      if (response.ok) {
        setMessage('Exam date updated successfully!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage('Failed to update exam date');
      }
    } catch (error) {
      console.error('Error updating exam date:', error);
      setMessage('An error occurred');
    } finally {
      setSaving(false);
    }
  };

  const calculateDaysLeft = () => {
    if (!examDate) return 0;
    const now = new Date().getTime();
    const target = new Date(examDate).getTime();
    const diff = target - now;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  if (loading) {
    return <div className="flex justify-center py-8"><Loader2 className="w-6 h-6 animate-spin" /></div>;
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800">
        <div className="flex items-center gap-3 mb-4">
          <Calendar className="w-6 h-6 text-blue-600" />
          <h3 className="font-semibold text-lg">Current Exam Countdown</h3>
        </div>
        <div className="text-center">
          <p className="text-5xl font-bold text-blue-600 mb-2">{calculateDaysLeft()}</p>
          <p className="text-muted-foreground">days until NDA exam</p>
        </div>
      </div>

      <div className="bg-muted/50 rounded-lg p-6">
        <h3 className="font-semibold text-lg mb-4">Update Exam Date</h3>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="examDate">NDA Exam Date & Time</Label>
            <Input
              id="examDate"
              type="datetime-local"
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
              required
            />
            <p className="text-sm text-muted-foreground">
              Set the target date and time for the NDA written exam
            </p>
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
                Save Exam Date
              </>
            )}
          </Button>
        </form>
      </div>

      <div className="bg-yellow-50 dark:bg-yellow-950/20 rounded-lg p-4 border border-yellow-200 dark:border-yellow-800">
        <p className="text-sm text-yellow-800 dark:text-yellow-400">
          <strong>Note:</strong> Changing the exam date will immediately update the countdown timer on the homepage for all users.
        </p>
      </div>
    </div>
  );
}