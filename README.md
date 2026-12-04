# AutoSprint

A simpler and faster task management app.

## Tech Stack

**Frontend**
- Next.js 16 (App Router, TypeScript)
- Tailwind CSS 4
- Shadcn/ui components (Base UI primitives)
- Lucide React icons
- Schibsted Grotesk (body) + Sora (headings)

**State**
- Local-first task store via `useSyncExternalStore`
- `localStorage` persistence

**Powered by AI**
- Rule-based "Suggested next" ranking
- Local goal → task breakdown (template-based; no model wired)

## Features
**Implemented**
- Dark-mode interface with a dense kanban and list view
- Drag-and-drop between columns, plus keyboard-accessible "Move to" menus
- Task drawer: status, priority, assignee, due date, notes, subtasks, comments
- Create tasks (`N` or the New task button) and per-column add
- Search across titles, notes, assignees, and status
- "Suggested next" ranked by priority and due date, with one-click Start
- Goal breakdown dialog that creates three ordered tasks
- Responsive: collapsible mobile sidebar, snap-scrolling board, create FAB
- Empty states, live-region announcements, and overdue highlighting

**Planned**
- Backend API + database (Supabase + Prisma)
- Real LLM integration for breakdown and prioritization
- Multi-user workspaces and real-time sync
- Keyboard card navigation (J/K) and command palette beyond ⌘K

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Fonts, dark mode, tooltip provider
│   ├── page.tsx            # Renders AppShell
│   └── globals.css         # Theme tokens, scrollbars, selection
├── components/
│   ├── app-shell.tsx       # Sidebar + mobile sheet + main content
│   ├── main-content.tsx    # View state, store wiring, dialogs
│   ├── sidebar.tsx         # Navigation
│   ├── top-bar.tsx         # Search, date, account menu
│   ├── next-up.tsx         # Suggested-next strip
│   ├── kanban-board.tsx    # Drag-and-drop columns
│   ├── task-card.tsx       # Dense card
│   ├── task-list-row.tsx   # List view row
│   ├── task-drawer.tsx     # Task detail sheet
│   ├── status-menu.tsx     # Reusable status control
│   ├── new-task-dialog.tsx
│   ├── ai-breakdown-dialog.tsx
│   └── ui/                 # Shadcn primitives
└── lib/
    ├── tasks.ts            # Types, seed data, date/priority helpers
    └── use-tasks.ts        # External store + localStorage
```
