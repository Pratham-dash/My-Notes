import React from 'react'
import { RefreshCw } from 'lucide-react'
import '../styles/SummaryDisplay.css'

export default function SummaryDisplay({
  summary,
  isLoading = false,
  onRefresh,
}) {
  if (!summary) {
    return null
  }

  const formatDate = (dateStr) => {
    try {
      const date = new Date(dateStr)
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    } catch {
      return dateStr
    }
  }

  return (
    <div className="summary-container">
      <div className="summary-header">
        <div className="summary-title-group">
          <h2 className="summary-title">✨ AI Summary</h2>
          <p className="summary-date">{formatDate(summary.date)}</p>
        </div>
        <button
          className="summary-refresh-btn"
          onClick={onRefresh}
          disabled={isLoading}
          title="Regenerate summary"
        >
          <RefreshCw size={18} className={isLoading ? 'spinning' : ''} />
        </button>
      </div>

      <div className="summary-content">
        <p className="summary-text">{summary.summary_text}</p>
      </div>

      {summary.status === 'processing' && (
        <div className="summary-status">
          <span className="status-spinner"></span>
          Generating summary...
        </div>
      )}

      {summary.status === 'failed' && (
        <div className="summary-status summary-error">
          Failed to generate summary: {summary.error_message}
        </div>
      )}
    </div>
  )
}
