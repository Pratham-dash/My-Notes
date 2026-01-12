// src/components/AnalogClock.jsx - Analog clock display
import React, { useState, useEffect } from 'react';
import '../styles/AnalogClock.css';

export default function AnalogClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours() % 12;

  const secondsDegree = (seconds / 60) * 360;
  const minutesDegree = ((minutes + seconds / 60) / 60) * 360;
  const hoursDegree = ((hours + minutes / 60) / 12) * 360;

  return (
    <div className="analog-clock">
      <div className="clock-face">
        {/* Hour markers */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="hour-marker"
            style={{
              transform: `rotate(${i * 30}deg) translateY(-85px)`
            }}
          >
            <div className="marker-dot"></div>
          </div>
        ))}
        
        {/* Clock hands */}
        <div
          className="hand hour-hand"
          style={{ transform: `rotate(${hoursDegree}deg)` }}
        ></div>
        <div
          className="hand minute-hand"
          style={{ transform: `rotate(${minutesDegree}deg)` }}
        ></div>
        <div
          className="hand second-hand"
          style={{ transform: `rotate(${secondsDegree}deg)` }}
        ></div>
        
        {/* Center dot */}
        <div className="center-dot"></div>
      </div>
    </div>
  );
}
