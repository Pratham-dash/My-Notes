// src/components/DigitalClock.jsx
import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import '../styles/DigitalClock.css';

export default function DigitalClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = String(time.getHours()).padStart(2, '0');
  const minutes = String(time.getMinutes()).padStart(2, '0');
  const seconds = String(time.getSeconds()).padStart(2, '0');

  return (
    <div className="digital-clock">
      <div className="time-digits">
        <span className="digit">{hours[0]}</span>
        <span className="digit">{hours[1]}</span>
        <span className="colon">:</span>
        <span className="digit">{minutes[0]}</span>
        <span className="digit">{minutes[1]}</span>
        <span className="colon">:</span>
        <span className="digit">{seconds[0]}</span>
        <span className="digit">{seconds[1]}</span>
      </div>
    </div>
  );
}
