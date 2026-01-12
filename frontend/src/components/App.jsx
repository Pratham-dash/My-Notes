// src/App.jsx - Redesigned with your specifications
import React, { useState, useEffect, useRef } from 'react';
import { format } from 'date-fns';
import { useAuthStore } from '../store/authStore';
import { noteAPI, summaryAPI, getErrorMessage } from '../services/api';
import AuthPage from '../pages/AuthPage';
import NoteEditor from './NoteEditor';
import HistorySidebar from './HistorySidebar';
import TimeSidebar from './TimeSidebar';
import SummaryDisplay from '../pages/SummaryDisplay';
import { Clock } from 'lucide-react';
import '../styles/App.css';

// DEVELOPMENT MODE - Bypass authentication
const DEV_MODE = true;

export default function App() {
  const { token, user, logout } = useAuthStore();
  const [isAuthenticated, setIsAuthenticated] = useState(DEV_MODE || !!token);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [note, setNote] = useState(null);
  const [summary, setSummary] = useState(null);
  const [historyData, setHistoryData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [timeSidebarOpen, setTimeSidebarOpen] = useState(false);
  const sidebarTimeoutRef = useRef(null);

  useEffect(() => {
    if (isAuthenticated) {
      loadNoteForDate(selectedDate);
      loadHistoryData();
    }
  }, [isAuthenticated, selectedDate]);

  const loadNoteForDate = async (date) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await noteAPI.getByDate(date);
      if (response.data.results && response.data.results.length > 0) {
        const noteData = response.data.results[0];
        setNote(noteData);
        setSummary(noteData.summary || null);
      } else {
        setNote(null);
        setSummary(null);
      }
    } catch (err) {
      console.error('Error loading note:', err);
      if (err.response?.status !== 404) {
        setError(`Failed to load note: ${getErrorMessage(err)}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const loadHistoryData = async () => {
    try {
      const response = await noteAPI.getCalendar();
      setHistoryData(response.data.data || []);
    } catch (err) {
      console.error('Error loading history:', err);
    }
  };

  const handleSaveNote = async (content) => {
    if (!content.trim()) {
      setError('Note cannot be empty');
      return;
    }
    try {
      setIsSaving(true);
      setError(null);
      if (note) {
        const response = await noteAPI.update(note.id, content);
        setNote(response.data);
        setSuccess('Note saved successfully');
      } else {
        const response = await noteAPI.create(content, selectedDate);
        setNote(response.data);
        setSuccess('Note created successfully');
        loadHistoryData();
      }
      setTimeout(() => setSuccess(null), 2000);
    } catch (err) {
      setError(`Failed to save note: ${getErrorMessage(err)}`);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteNote = async () => {
    if (!note || !window.confirm('Delete this note?')) return;
    try {
      setIsLoading(true);
      setError(null);
      await noteAPI.delete(note.id);
      setNote(null);
      setSummary(null);
      setSuccess('Note deleted');
      loadHistoryData();
      setTimeout(() => setSuccess(null), 2000);
    } catch (err) {
      setError(`Failed to delete note: ${getErrorMessage(err)}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateSummary = async () => {
    if (!note) {
      setError('Write a note first to generate a summary');
      return;
    }
    try {
      setIsGeneratingSummary(true);
      setError(null);
      await noteAPI.generateSummary(selectedDate);
      let attempts = 0;
      const pollSummary = setInterval(async () => {
        attempts++;
        try {
          const response = await summaryAPI.getByDate(selectedDate);
          if (response.data.results && response.data.results.length > 0) {
            const summaryData = response.data.results[0];
            if (summaryData.status === 'completed') {
              setSummary(summaryData);
              setSuccess('Summary generated successfully!');
              clearInterval(pollSummary);
              setTimeout(() => setSuccess(null), 3000);
            } else if (summaryData.status === 'failed') {
              setError(`Summary failed: ${summaryData.error_message}`);
              clearInterval(pollSummary);
            }
          }
        } catch (err) {
          console.error('Error polling summary:', err);
        }
        if (attempts >= 30) {
          clearInterval(pollSummary);
          setError('Summary generation timeout. Try again.');
        }
      }, 1000);
    } catch (err) {
      setError(`Failed to generate summary: ${getErrorMessage(err)}`);
    } finally {
      setIsGeneratingSummary(false);
    }
  };

  useEffect(() => {
    if (!isAuthenticated) return;
    const handleMouseMove = (e) => {
      if (e.clientX < 20) {
        setSidebarOpen(true);
        if (sidebarTimeoutRef.current) clearTimeout(sidebarTimeoutRef.current);
      } else if (e.clientX > 350) {
        if (sidebarTimeoutRef.current) clearTimeout(sidebarTimeoutRef.current);
        sidebarTimeoutRef.current = setTimeout(() => {
          setSidebarOpen(false);
        }, 500);
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isAuthenticated]);

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    loadHistoryData();
  };

  const handleLogout = () => {
    if (window.confirm('Logout?')) {
      logout();
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      setIsAuthenticated(false);
    }
  };

  if (!isAuthenticated) {
    return <AuthPage onAuthSuccess={handleAuthSuccess} />;
  }

  return (
    <div className="app-redesigned">
      <button 
        className={`hamburger-menu ${sidebarOpen ? 'hidden' : ''}`} 
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
      
      <button 
        className={`clock-menu ${timeSidebarOpen ? 'hidden' : ''}`} 
        onClick={() => setTimeSidebarOpen(!timeSidebarOpen)}
        title="View Time & Date"
      >
        <Clock size={24} />
      </button>
      
      <HistorySidebar
        isOpen={sidebarOpen}
        historyData={historyData}
        selectedDate={selectedDate}
        onDateSelect={(date) => setSelectedDate(date)}
        onGenerateSummary={handleGenerateSummary}
        isGeneratingSummary={isGeneratingSummary}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
        user={user}
      />
      
      <TimeSidebar
        isOpen={timeSidebarOpen}
        onClose={() => setTimeSidebarOpen(false)}
        selectedDate={selectedDate}
      />
      
      <div className="main-content">
        {error && (
          <div className="alert alert-error">
            <span>{error}</span>
            <button className="alert-close" onClick={() => setError(null)}>×</button>
          </div>
        )}
        {success && (
          <div className="alert alert-success">
            <span>{success}</span>
            <button className="alert-close" onClick={() => setSuccess(null)}>×</button>
          </div>
        )}
        <div className="editor-wrapper">
          <NoteEditor
            date={selectedDate}
            content={note?.content || ''}
            onSave={handleSaveNote}
            onDelete={handleDeleteNote}
            onGenerateSummary={handleGenerateSummary}
            isSaving={isSaving}
            hasNote={!!note}
            isLoading={isLoading}
            isGeneratingSummary={isGeneratingSummary}
          />
        </div>
        {summary && (
          <div className="summary-wrapper">
            <SummaryDisplay
              summary={summary}
              isLoading={isGeneratingSummary}
              onRefresh={handleGenerateSummary}
            />
          </div>
        )}
      </div>
      {!sidebarOpen && <div className="sidebar-hint">← Move to left edge</div>}
    </div>
  );
}
