# Pytho

A beginner-friendly Python sandbox that runs real Python in your browser, with an AI tutor that sees your code and explains errors in plain English.

## What it does

- Real Python 3.11 execution via Pyodide (runs entirely in the browser, no server needed)
- VS Code dark theme layout — editor, output terminal, AI tutor panel
- 8 structured lessons from absolute zero (print → variables → math → strings → if/else → loops → functions → lists)
- AI tutor (Claude) built in — sees your exact code, explains errors, guides you without giving away answers
- One-click "Ask about this error" button when code crashes
- Tab key indentation, Ctrl+Enter to run, line numbers

## Stack

- Vite + React + TypeScript
- Pyodide for Python execution (WebAssembly)
- Claude API for the AI tutor
- No CSS framework — plain CSS with VS Code dark theme tokens

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:5173/`

Python loads automatically from the CDN — takes 10-15 seconds on first load. The "Python 3.11 ready" indicator in the top right confirms it's ready.

## Adding lessons

Edit `src/data/lessons.ts` — add a new object to the `LESSONS` array with `id`, `title`, `description`, `code`, and `hint`.
