import React from 'react';

export default function CountdownTimer({ targetDate }) {
  const [timeLeft, setTimeLeft] = React.useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  React.useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const target = new Date(targetDate).getTime();
      const distance = target - now;

      if (distance <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex gap-4">
      <div className="text-center">
        <div className="text-3xl font-bold text-zinc-900">{timeLeft.days}</div>
        <div className="text-xs text-zinc-500">Days</div>
      </div>
      <div className="text-center">
        <div className="text-3xl font-bold text-zinc-900">{timeLeft.hours}</div>
        <div className="text-xs text-zinc-500">Hours</div>
      </div>
      <div className="text-center">
        <div className="text-3xl font-bold text-zinc-900">{timeLeft.minutes}</div>
        <div className="text-xs text-zinc-500">Minutes</div>
      </div>
      <div className="text-center">
        <div className="text-3xl font-bold text-zinc-900">{timeLeft.seconds}</div>
        <div className="text-xs text-zinc-500">Seconds</div>
      </div>
    </div>
  );
}
