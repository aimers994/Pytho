import { useRef, useEffect, useState, useCallback } from 'react'

interface EditorProps {
  value: string
  onChange: (val: string) => void
  onRun: () => void
  pyStatus: 'loading' | 'ready' | 'error'
  isRunning: boolean
}

export function Editor({ value, onChange, onRun, pyStatus, isRunning }: EditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const [lineCount, setLineCount] = useState(1)
  const [cursorLine, setCursorLine] = useState(1)

  const updateCursor = useCallback(() => {
    const ta = textareaRef.current
    if (!ta) return
    const lines = ta.value.substring(0, ta.selectionStart).split('\n')
    setCursorLine(lines.length)
    setLineCount(ta.value.split('\n').length)
  }, [])

  useEffect(() => {
    setLineCount(value.split('\n').length)
  }, [value])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault()
      const ta = e.currentTarget
      const start = ta.selectionStart
      const end = ta.selectionEnd
      const newVal = value.substring(0, start) + '    ' + value.substring(end)
      onChange(newVal)
      requestAnimationFrame(() => {
        ta.selectionStart = ta.selectionEnd = start + 4
        updateCursor()
      })
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault()
      onRun()
    }
  }

  const canRun = pyStatus === 'ready' && !isRunning

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
      {/* Tabs */}
      <div style={{ background: 'var(--bg-sidebar)', borderBottom: '1px solid var(--border-color)', display: 'flex', flexShrink: 0 }}>
        <div style={{
          fontSize: 12,
          color: 'var(--text-white)',
          padding: '8px 16px',
          background: 'var(--bg-tab-active)',
          borderTop: '2px solid var(--accent)',
          borderRight: '1px solid var(--border-color)',
        }}>
          main.py
        </div>
      </div>

      {/* Toolbar */}
      <div style={{
        background: 'var(--bg-toolbar)',
        padding: '6px 12px',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        borderBottom: '1px solid var(--border-color)',
        flexShrink: 0,
      }}>
        <button
          onClick={onRun}
          disabled={!canRun}
          style={{
            background: canRun ? '#4ec9b0' : '#444',
            color: canRun ? '#1e1e1e' : '#888',
            padding: '5px 14px',
            borderRadius: 3,
            fontSize: 12,
            fontWeight: 600,
            cursor: canRun ? 'pointer' : 'not-allowed',
            fontFamily: 'var(--font-ui)',
            transition: 'background 0.1s',
          }}
        >
          {isRunning ? '⏳ Running...' : '▶ Run'}
        </button>
        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Ctrl+Enter to run</span>
        <span style={{ marginLeft: 'auto', fontSize: 11, color: pyStatus === 'ready' ? 'var(--text-success)' : pyStatus === 'error' ? 'var(--text-error)' : 'var(--text-warning)' }}>
          {pyStatus === 'ready' ? '● Python 3.11 ready' : pyStatus === 'error' ? '● Python failed to load' : '○ Loading Python...'}
        </span>
      </div>

      {/* Editor area */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden', position: 'relative' }}>
        {/* Line numbers */}
        <div style={{
          background: 'var(--bg-editor)',
          minWidth: 44,
          padding: '12px 0',
          textAlign: 'right',
          userSelect: 'none',
          flexShrink: 0,
          overflowY: 'hidden',
          fontFamily: 'var(--font-mono)',
        }}>
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i + 1} style={{
              fontSize: 12,
              lineHeight: '20px',
              paddingRight: 10,
              color: i + 1 === cursorLine ? '#c6c6c6' : '#4a4a4a',
            }}>
              {i + 1}
            </div>
          ))}
        </div>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={value}
          onChange={e => { onChange(e.target.value); updateCursor() }}
          onKeyDown={handleKeyDown}
          onClick={updateCursor}
          onKeyUp={updateCursor}
          spellCheck={false}
          style={{
            flex: 1,
            background: 'var(--bg-editor)',
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-mono)',
            fontSize: 13,
            lineHeight: '20px',
            padding: '12px 16px',
            border: 'none',
            resize: 'none',
            outline: 'none',
            tabSize: 4,
            overflowY: 'auto',
            whiteSpace: 'pre',
          }}
        />
      </div>

      {/* Mini statusbar for editor */}
      <div style={{
        background: 'var(--bg-sidebar)',
        padding: '2px 16px',
        display: 'flex',
        gap: 16,
        borderTop: '1px solid var(--border-color)',
        flexShrink: 0,
      }}>
        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Ln {cursorLine}</span>
        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Python 3</span>
        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>UTF-8</span>
      </div>
    </div>
  )
}
