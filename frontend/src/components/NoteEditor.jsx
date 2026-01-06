// src/components/NoteEditor.jsx - Redesigned
import React, { useState, useEffect, useRef } from 'react';
import { Save, Trash2, Sparkles } from 'lucide-react';
import '../styles/NoteEditor.css';

export default function NoteEditor({
  date,
  content = '',
  onSave,
  onDelete,
  onGenerateSummary,
  isSaving = false,
  hasNote = false,
  isLoading = false,
  isGeneratingSummary = false,
}) {
  const [text, setText] = useState(content);
  const [autoSaveStatus, setAutoSaveStatus] = useState('');
  const textareaRef = useRef(null);
  const saveTimeoutRef = useRef(null);

  useEffect(() => {
    if (text === content) return;
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    setAutoSaveStatus('saving...');
    saveTimeoutRef.current = setTimeout(() => {
      if (text.trim()) {
        onSave(text);
        setAutoSaveStatus('saved');
        setTimeout(() => setAutoSaveStatus(''), 2000);
      }
    }, 2000);

    return () => {
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    };
  }, [text, content, onSave]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(
        textareaRef.current.scrollHeight,
        600
      ) + 'px';
    }
  }, [text]);

  const handleSaveClick = () => {
    if (text.trim()) {
      onSave(text);
      setAutoSaveStatus('saved');
      setTimeout(() => setAutoSaveStatus(''), 2000);
    }
  };

  const handleDeleteClick = () => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      onDelete();
    }
  };

  const charCount = text.length;

  if (isLoading) {
    return (
      <div className="note-editor-box loading">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="note-editor-box">
      <div className="editor-header">
        <h2 className="editor-title">Write your thoughts...</h2>
        <div className="editor-actions">
          <button
            className="btn btn-save"
            onClick={handleSaveClick}
            disabled={isSaving || !text.trim()}
            title="Save note"
          >
            <Save size={18} />
            Save
          </button>
          {hasNote && (
            <button
              className="btn btn-delete"
              onClick={handleDeleteClick}
              disabled={isSaving}
              title="Delete note"
            >
              <Trash2 size={18} />
              Delete
            </button>
          )}
        </div>
      </div>
      <div className="editor-area">
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start typing here... Write anything you want, just like MS Word. Your thoughts, feelings, experiences, goals..."
          className="editor-textarea"
        />
        <button
          className="btn-ai-summary"
          onClick={onGenerateSummary}
          disabled={!text.trim() || isGeneratingSummary}
          title="Generate AI Summary"
        >
          <Sparkles size={20} />
          {isGeneratingSummary ? 'Generating...' : 'AI Summary'}
        </button>
        <div className="editor-footer">
          <div className="char-counter">
            <span>{charCount.toLocaleString()} characters</span>
          </div>
          <div className="save-status">
            {autoSaveStatus === 'saving...' && (
              <span className="status-saving">
                <span className="dot-spinner">
                  <span></span><span></span><span></span>
                </span>
                Auto-saving...
              </span>
            )}
            {autoSaveStatus === 'saved' && (
              <span className="status-saved">✓ Auto-saved</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
