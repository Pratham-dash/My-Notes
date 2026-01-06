// src/components/HistorySidebar.jsx
import React from 'react';
import { format, subDays } from 'date-fns';
import { ChevronRight, User, Clock, Settings, LogOut } from 'lucide-react';
import '../styles/HistorySidebar.css';

export default function HistorySidebar({
  isOpen,
  historyData,
  selectedDate,
  onDateSelect,
  onGenerateSummary,
  isGeneratingSummary,
  onClose,
  onLogout,
  user,
}) {
  const days = [];
  for (let i = 4; i >= 0; i--) {
    days.push(subDays(new Date(), i));
  }

  const getDayData = (date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return historyData.find(
      (d) => format(new Date(d.date), 'yyyy-MM-dd') === dateStr
    );
  };

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'visible' : ''}`} onClick={onClose}></div>
      <div className={`history-sidebar ${isOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-content">
          <div className="sidebar-header">
            <h2>Notes App</h2>
          </div>

          <div className="sidebar-section user-section">
            <div className="user-profile">
              <div className="user-avatar">
                <User size={24} />
              </div>
              <div className="user-details">
                <div className="user-name">{user?.username || 'User'}</div>
                <div className="user-email">{user?.email || 'user@example.com'}</div>
              </div>
            </div>
            <button className="logout-button" onClick={onLogout}>
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>

          <div className="sidebar-section">
            <h3 className="section-title">
              <Clock size={18} />
              History
            </h3>
            <p className="section-subtitle">Last 5 Days</p>
            <div className="history-list">
              {days.map((day) => {
                const dayData = getDayData(day);
                const isSelected = format(day, 'yyyy-MM-dd') === 
                                   format(selectedDate, 'yyyy-MM-dd');
                return (
                  <button
                    key={format(day, 'yyyy-MM-dd')}
                    className={`history-item ${isSelected ? 'active' : ''}`}
                    onClick={() => onDateSelect(day)}
                  >
                    <div className="history-date">
                      <div className="day-name">{format(day, 'EEE')}</div>
                      <div className="day-num">{format(day, 'd')}</div>
                    </div>
                    <div className="history-info">
                      <div className="month-year">{format(day, 'MMM yyyy')}</div>
                      {dayData?.has_note && (
                        <span className="note-badge">Note saved</span>
                      )}
                    </div>
                    <ChevronRight size={16} className="arrow" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="sidebar-section">
            <h3 className="section-title">
              <Settings size={18} />
              Settings
            </h3>
            <button className="settings-item">
              <span>Preferences</span>
              <ChevronRight size={16} />
            </button>
            <button className="settings-item">
              <span>Theme</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
