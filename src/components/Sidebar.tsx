import { LESSONS } from '../data/lessons'

interface SidebarProps {
  currentLesson: number
  completedLessons: Set<number>
  onSelectLesson: (id: number) => void
}

export function Sidebar({ currentLesson, completedLessons, onSelectLesson }: SidebarProps) {
  return (
    <div style={{
      width: 200,
      background: 'var(--bg-sidebar)',
      borderRight: '1px solid var(--border-color)',
      display: 'flex',
      flexDirection: 'column',
      flexShrink: 0,
      overflow: 'hidden',
    }}>
      <div style={{ padding: '12px 16px 6px', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
        Explorer
      </div>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        padding: '4px 16px 4px 28px',
        fontSize: 12,
        color: 'var(--text-white)',
        background: 'var(--bg-selected)',
      }}>
        <span style={{ fontSize: 14 }}>🐍</span>
        main.py
      </div>

      <div style={{ marginTop: 8, borderTop: '1px solid var(--border-color)', paddingTop: 8, overflow: 'auto', flex: 1 }}>
        <div style={{ padding: '4px 16px 8px', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Lessons
        </div>
        {LESSONS.map(lesson => {
          const isActive = lesson.id === currentLesson
          const isDone = completedLessons.has(lesson.id)
          return (
            <div
              key={lesson.id}
              onClick={() => onSelectLesson(lesson.id)}
              style={{
                fontSize: 11,
                padding: '5px 16px 5px 20px',
                cursor: 'pointer',
                borderLeft: `3px solid ${isActive ? 'var(--accent)' : 'transparent'}`,
                background: isActive ? '#1e2a3a' : 'transparent',
                color: isActive ? 'var(--text-success)' : isDone ? '#5a5a5a' : 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transition: 'background 0.1s',
              }}
              onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = 'var(--bg-hover)' }}
              onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = 'transparent' }}
            >
              <span>{lesson.title}</span>
              {isDone && <span style={{ color: 'var(--text-success)', fontSize: 10 }}>✓</span>}
            </div>
          )
        })}
      </div>
    </div>
  )
}
