"use client";

import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

interface CountdownTimerProps {
  targetDate: string;
}

export function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = new Date(targetDate).getTime() - new Date().getTime();
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="bg-gradient-to-br from-blue-600 to-purple-700 text-white rounded-lg p-6 shadow-xl">
      <div className="flex items-center gap-2 mb-4">
        <Clock className="w-5 h-5" />
        <h3 className="font-bold text-lg">NDA Exam Countdown</h3>
      </div>
      
      <div className="text-center mb-4">
        <p className="text-3xl font-bold">{timeLeft.days}</p>
        <p className="text-sm opacity-90">days are left</p>
      </div>
      
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="bg-white/20 rounded p-2">
          <p className="text-2xl font-bold">{String(timeLeft.hours).padStart(2, '0')}</p>
          <p className="text-xs opacity-80">Hours</p>
        </div>
        <div className="bg-white/20 rounded p-2">
          <p className="text-2xl font-bold">{String(timeLeft.minutes).padStart(2, '0')}</p>
          <p className="text-xs opacity-80">Minutes</p>
        </div>
        <div className="bg-white/20 rounded p-2">
          <p className="text-2xl font-bold">{String(timeLeft.seconds).padStart(2, '0')}</p>
          <p className="text-xs opacity-80">Seconds</p>
        </div>
      </div>
    </div>
  );
}