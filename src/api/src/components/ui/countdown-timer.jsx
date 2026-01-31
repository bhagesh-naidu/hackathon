import React, { useState, useEffect } from 'react';
import { cn } from "@/lib/utils";

export function CountdownTimer({ targetDate, className }) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const difference = new Date(targetDate) - new Date();
    
    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      total: difference
    };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const TimeBlock = ({ value, label }) => (
    <div className="flex flex-col items-center">
      <div className="bg-zinc-900 text-white rounded-xl px-4 py-3 min-w-[70px] text-center">
        <span className="text-3xl md:text-4xl font-bold tracking-tight">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="text-xs text-zinc-500 mt-2 uppercase tracking-widest">{label}</span>
    </div>
  );

  return (
    <div className={cn("flex gap-3 md:gap-4", className)}>
      <TimeBlock value={timeLeft.days} label="Days" />
      <div className="text-3xl text-zinc-300 self-center pb-6">:</div>
      <TimeBlock value={timeLeft.hours} label="Hours" />
      <div className="text-3xl text-zinc-300 self-center pb-6">:</div>
      <TimeBlock value={timeLeft.minutes} label="Mins" />
      <div className="text-3xl text-zinc-300 self-center pb-6">:</div>
      <TimeBlock value={timeLeft.seconds} label="Secs" />
    </div>
  );
}

export default CountdownTimer;