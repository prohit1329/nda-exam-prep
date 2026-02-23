"use client";

import { useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

export function VisitorTracker() {
  useEffect(() => {
    const trackVisit = async () => {
      // Get or create session ID
      let sessionId = localStorage.getItem('visitor_session_id');
      
      if (!sessionId) {
        sessionId = uuidv4();
        localStorage.setItem('visitor_session_id', sessionId);
      }

      // Track the visit
      try {
        await fetch('/api/track-visit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId }),
        });
      } catch (error) {
        console.error('Failed to track visit:', error);
      }
    };

    trackVisit();

    // Track visit every 5 minutes to show as "active"
    const interval = setInterval(trackVisit, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  return null; // This component doesn't render anything
}