import { useState, useEffect, useCallback } from 'react'

type PyodideStatus = 'loading' | 'ready' | 'error'

interface RunResult {
  output: string
  error: string | null
}

declare global {
  interface Window {
    loadPyodide: (config: { indexURL: string }) => Promise<unknown>
    pyodide: unknown
  }
}

export function usePyodide() {
  const [status, setStatus] = useState<PyodideStatus>('loading')
  const [pyodide, setPyodide] = useState<unknown>(null)

  useEffect(() => {
    async function load() {
      try {
        if (!document.querySelector('script[src*="pyodide"]')) {
          const script = document.createElement('script')
          script.src = 'https://cdn.jsdelivr.net/pyodide/v0.25.0/full/pyodide.js'
          document.head.appendChild(script)
          await new Promise<void>((res, rej) => {
            script.onload = () => res()
            script.onerror = () => rej(new Error('Failed to load Pyodide script'))
          })
        }
        const py = await window.loadPyodide({
          indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.25.0/full/',
        })
        setPyodide(py)
        setStatus('ready')
      } catch {
        setStatus('error')
      }
    }
    load()
  }, [])

  const runCode = useCallback(async (code: string): Promise<RunResult> => {
    if (!pyodide || status !== 'ready') {
      return { output: '', error: 'Python is still loading. Please wait.' }
    }

    let output = ''
    let errorMsg: string | null = null

    const py = pyodide as {
      setStdout: (opts: { batched: (s: string) => void }) => void
      setStderr: (opts: { batched: (s: string) => void }) => void
      runPythonAsync: (code: string) => Promise<void>
    }

    py.setStdout({ batched: (text: string) => { output += text + '\n' } })
    py.setStderr({ batched: (text: string) => { output += text + '\n' } })

    try {
      await py.runPythonAsync(code)
    } catch (err) {
      const raw = String(err)
      const lines = raw.split('\n').filter((l: string) => l.trim())
      errorMsg = lines.slice(-4).join('\n')
    }

    return { output: output.trimEnd(), error: errorMsg }
  }, [pyodide, status])

  return { status, runCode }
}
