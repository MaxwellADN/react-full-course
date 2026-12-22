# React Full Course (React 19.3) — From Zero to Expert

Official companion repository for the **React Full Course** on the [Maxwell ADN](https://www.youtube.com/@MaxwellADN) YouTube channel.

## Stack
- **React 19.3** (Actions, `useActionState`, `useFormStatus`, `useOptimistic`, `use()`, `<Activity>`, `useEffectEvent`, `<ViewTransition>`, Fragment Refs)
- **Vite 8** + **TypeScript 7** + **Tailwind CSS v4** + **React Compiler**
- **React Router v8** (Data mode, nested layouts, protected & lazy routes)
- **TanStack Query v5** (caching, prefetching, optimistic updates, Suspense)
- **Redux Toolkit** & **Zustand**
- **Vitest 5** & **React Testing Library**

## Course Structure
- `video-02-setup/` — Node, Vite, first React app & JSX
- `video-03-components/` — Components, Props & TypeScript
- `video-04-state/` — `useState`, Events & Re-rendering
- `video-05-lists-styling/` — Conditional Rendering, Lists, Keys & Tailwind v4
- `video-06-forms-actions/` — Forms & React 19 Actions
- `video-07-effects/` — `useEffect` & `useEffectEvent`
- `video-08-refs/` — Refs, DOM Access & Fragment Refs
- `video-09-context-reducer/` — Context, `useReducer` & Custom Hooks
- `video-10-async-suspense/` — `use()`, Suspense, Error Boundaries & `<Activity>`
- `video-11-routing/` — React Router v8
- `video-12-tanstack-query/` — TanStack Query v5
- `video-13-redux-toolkit/` — Redux Toolkit & React-Redux
- `video-14-zustand/` — Zustand & State Tool Selection
- `video-15-performance/` — React Compiler & Concurrent Features
- `video-16-testing-a11y/` — Vitest & Accessibility
- `video-17-server-components/` — Server Components & Server Functions
- `taskflow-api/` — Node + Express + SQLite REST API (generated with Claude Code in Video 18)
- `taskflow-web/` — Complete TaskFlow Kanban App (built in Video 19)

## Quick Start (TaskFlow)
```bash
# 1. Start the backend API (http://localhost:4000)
cd taskflow-api && npm install && npm run dev

# 2. Start the React frontend (http://localhost:5173)
cd taskflow-web && npm install && npm run dev
```

Demo account: `demo@taskflow.dev` / `demo1234`
