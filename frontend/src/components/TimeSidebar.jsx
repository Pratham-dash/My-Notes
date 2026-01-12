// src/components/TimeSidebar.jsx - Right sidebar with clocks and date
import React from 'react';
import { format } from 'date-fns';
import { Clock } from 'lucide-react';
import AnalogClock from './AnalogClock';
import DigitalClock from './DigitalClock';
import '../styles/TimeSidebar.css';

export default function TimeSidebar({ isOpen, onClose, selectedDate }) {
  const dayName = format(selectedDate, 'EEEE').toUpperCase();
  const dateStr = format(selectedDate, 'MMMM d, yyyy');
  const fullDate = format(selectedDate, 'EEEE, MMMM d, yyyy');

  return (
    <>
      <div 
        className={`time-sidebar-overlay ${isOpen ? 'visible' : ''}`}
        onClick={onClose}
      ></div>
      
      <div className={`time-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="time-sidebar-content">
          <div className="time-sidebar-header">
            <Clock size={20} />
            <h2>Time & Date</h2>
          </div>
          
          <div className="time-section">
            <h3 className="section-label">Analog Clock</h3>
            <AnalogClock />
          </div>
          
          <div className="time-section">
            <h3 className="section-label">Digital Time</h3>
            <DigitalClock />
          </div>
          
          <div className="time-section date-section">
            <h3 className="section-label">Current Date</h3>
            <div className="date-display-box">
              <div className="day-name-large">{dayName}</div>
              <div className="date-text-large">{dateStr}</div>
              <div className="full-date-text">{fullDate}</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
