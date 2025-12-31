import React, { useState, useEffect } from 'react';

const Countdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 7,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Set deadline to 7 days from now (simulated fixed end date for demo)
    // In a real app, this might be a fixed timestamp from a DB
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 7);
    const endTime = targetDate.getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = endTime - now;

      if (distance < 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex gap-4 justify-center items-center text-white my-6">
      <TimeUnit value={timeLeft.days} label="일" />
      <span className="text-2xl font-bold pb-6">:</span>
      <TimeUnit value={timeLeft.hours} label="시간" />
      <span className="text-2xl font-bold pb-6">:</span>
      <TimeUnit value={timeLeft.minutes} label="분" />
      <span className="text-2xl font-bold pb-6">:</span>
      <TimeUnit value={timeLeft.seconds} label="초" />
    </div>
  );
};

const TimeUnit = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center">
    <div className="bg-brand-600 w-16 h-16 sm:w-20 sm:h-20 rounded-lg flex items-center justify-center text-2xl sm:text-4xl font-black shadow-lg shadow-brand-500/30 border border-brand-400">
      {String(value).padStart(2, '0')}
    </div>
    <span className="text-sm mt-2 text-gray-400">{label}</span>
  </div>
);

export default Countdown;