import { useState, useCallback } from 'react'
import { Sidebar } from './components/Sidebar'
import { Editor } from './components/Editor'
import { OutputPanel } from './components/OutputPanel'
import { AIPanel } from './components/AIPanel'
import { usePyodide } from './hooks/usePyodide'
import { useAITutor } from './hooks/useAITutor'
import { LESSONS } from './data/lessons'
import './styles/global.css'

type RightPanel = 'output' | 'ai'

export default function App() {
  const [code, setCode] = useState(LESSONS[0].code)
  const [currentLesson, setCurrentLesson] = useState(1)
  const [completedLessons, setCompletedLessons] = useState<Set<number>>(new Set())
  const [output, setOutput] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isRunning, setIsRunning] = useState(false)
  const [rightPanel, setRightPanel] = useState<RightPanel>('output')

  const { status: pyStatus, runCode } = usePyodide()
  const { messages, isThinking, ask, askAboutError } = useAITutor()

  const handleRun = useCallback(async () => {
    if (pyStatus !== 'ready' || isRunning) return
    setIsRunning(true)
    setOutput('')
    setError(null)

    const result = await runCode(code)
    setOutput(result.output)
    setError(result.error)
    setIsRunning(false)
    setRightPanel('output')

    if (!result.error) {
      setCompletedLessons(prev => new Set([...prev, currentLesson]))
    }
  }, [code, pyStatus, isRunning, runCode, currentLesson])

  const handleSelectLesson = useCallback((id: number) => {
    const lesson = LESSONS.find(l => l.id === id)
    if (!lesson) return
    setCurrentLesson(id)
    setCode(lesson.code)
    setOutput('')
    setError(null)
    setRightPanel('output')
  }, [])

  const handleAskAboutError = useCallback(() => {
    setRightPanel('ai')
    if (error) askAboutError(error, code, output)
  }, [error, code, output, askAboutError])

  const handleAsk = useCallback((question: string) => {
    ask(question, code, output, error)
  }, [ask, code, output, error])

  const currentLessonData = LESSONS.find(l => l.id === currentLesson)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
      {/* Titlebar */}
      <div style={{
        background: 'var(--bg-titlebar)',
        padding: '8px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        flexShrink: 0,
        userSelect: 'none',
      }}>
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57' }} />
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#febc2e' }} />
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28c840' }} />
        <span style={{ fontSize: 13, color: 'var(--text-secondary)', marginLeft: 8 }}>
          Pytho — Python Sandbox
        </span>
        <span style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 8 }}>
          {currentLessonData ? `Lesson ${currentLesson}: ${currentLessonData.title}` : ''}
        </span>
      </div>

      {/* Menubar */}
      <div style={{
        background: 'var(--bg-menubar)',
        padding: '3px 16px',
        display: 'flex',
        gap: 16,
        flexShrink: 0,
      }}>
        {['File', 'Edit', 'Run', 'View', 'Help'].map(item => (
          <span key={item} style={{
            fontSize: 12,
            color: 'var(--text-secondary)',
            padding: '2px 6px',
            borderRadius: 3,
            cursor: 'default',
          }}>{item}</span>
        ))}
      </div>

      {/* Main content */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Sidebar */}
        <Sidebar
          currentLesson={currentLesson}
          completedLessons={completedLessons}
          onSelectLesson={handleSelectLesson}
        />

        {/* Editor */}
        <Editor
          value={code}
          onChange={setCode}
          onRun={handleRun}
          pyStatus={pyStatus}
          isRunning={isRunning}
        />

        {/* Right panel */}
        <div style={{
          width: 340,
          background: 'var(--bg-panel)',
          borderLeft: '1px solid var(--border-color)',
          display: 'flex',
          flexDirection: 'column',
          flexShrink: 0,
        }}>
          {/* Panel tabs */}
          <div style={{
            display: 'flex',
            background: 'var(--bg-editor)',
            borderBottom: '1px solid var(--border-color)',
            flexShrink: 0,
          }}>
            {(['output', 'ai'] as RightPanel[]).map(panel => (
              <div
                key={panel}
                onClick={() => setRightPanel(panel)}
                style={{
                  fontSize: 12,
                  color: rightPanel === panel ? 'var(--text-secondary)' : 'var(--text-muted)',
                  padding: '8px 16px',
                  cursor: 'pointer',
                  borderBottom: `2px solid ${rightPanel === panel ? 'var(--accent)' : 'transparent'}`,
                  userSelect: 'none',
                }}
              >
                {panel === 'output' ? 'Output' : '🤖 Pytho AI'}
              </div>
            ))}
          </div>

          {/* Lesson hint */}
          {currentLessonData && (
            <div style={{
              padding: '8px 12px',
              borderBottom: '1px solid var(--border-color)',
              fontSize: 11,
              color: 'var(--text-muted)',
              lineHeight: '16px',
              flexShrink: 0,
            }}>
              <span style={{ color: 'var(--text-success)' }}>💡 </span>
              {currentLessonData.hint}
            </div>
          )}

          {/* Panel content */}
          {rightPanel === 'output' ? (
            <OutputPanel
              output={output}
              error={error}
              isRunning={isRunning}
              onAskAboutError={handleAskAboutError}
            />
          ) : (
            <AIPanel
              messages={messages}
              isThinking={isThinking}
              onAsk={handleAsk}
            />
          )}
        </div>
      </div>

      {/* Statusbar */}
      <div style={{
        background: 'var(--bg-statusbar)',
        padding: '3px 16px',
        display: 'flex',
        gap: 16,
        flexShrink: 0,
      }}>
        <span style={{ fontSize: 11, color: '#fff', opacity: 0.9 }}>Pytho</span>
        <span style={{ fontSize: 11, color: '#fff', opacity: 0.9 }}>
          {pyStatus === 'ready' ? 'Python 3.11 ready' : pyStatus === 'error' ? 'Python failed' : 'Loading Python...'}
        </span>
        <span style={{ fontSize: 11, color: '#fff', opacity: 0.9, marginLeft: 'auto' }}>
          Lesson {currentLesson} / {LESSONS.length}
        </span>
      </div>
    </div>
  )
}
