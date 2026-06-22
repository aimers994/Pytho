interface OutputPanelProps {
  output: string
  error: string | null
  isRunning: boolean
  onAskAboutError: () => void
}

export function OutputPanel({ output, error, isRunning, onAskAboutError }: OutputPanelProps) {
  return (
    <div style={{
      flex: 1,
      overflow: 'auto',
      padding: 12,
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      lineHeight: '18px',
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
    }}>
      {isRunning && (
        <div style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Running...</div>
      )}

      {!isRunning && !output && !error && (
        <div style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>
          Click ▶ Run or press Ctrl+Enter to run your code.
        </div>
      )}

      {output && !error && (
        <>
          <div style={{ color: 'var(--text-muted)', fontSize: 11, marginBottom: 4 }}>Output:</div>
          {output.split('\n').map((line, i) => (
            <div key={i} style={{ color: 'var(--text-success)', whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
              {line}
            </div>
          ))}
        </>
      )}

      {error && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {output && (
            <>
              <div style={{ color: 'var(--text-muted)', fontSize: 11 }}>Output before error:</div>
              {output.split('\n').map((line, i) => (
                <div key={i} style={{ color: 'var(--text-success)', whiteSpace: 'pre-wrap' }}>{line}</div>
              ))}
              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: 8 }} />
            </>
          )}
          <div style={{ color: 'var(--text-muted)', fontSize: 11 }}>Error:</div>
          {error.split('\n').map((line, i) => (
            <div key={i} style={{ color: 'var(--text-error)', whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
              {line}
            </div>
          ))}
          <button
            onClick={onAskAboutError}
            style={{
              marginTop: 8,
              alignSelf: 'flex-start',
              background: 'var(--bg-error)',
              color: 'var(--text-error)',
              border: '1px solid var(--text-error)',
              padding: '5px 12px',
              borderRadius: 3,
              fontSize: 11,
              cursor: 'pointer',
              fontFamily: 'var(--font-ui)',
            }}
          >
            Ask Pytho AI to explain this error →
          </button>
        </div>
      )}
    </div>
  )
}
