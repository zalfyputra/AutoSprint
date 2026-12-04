'use client';

import { useEffect, useState } from 'react';
import {
  LayoutGrid,
  List,
  Plus,
  Sparkles,
  SquarePen,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TopBar } from '@/components/top-bar';
import { NextUp } from '@/components/next-up';
import { KanbanBoard } from '@/components/kanban-board';
import { TaskListRow } from '@/components/task-list-row';
import { TaskDrawer } from '@/components/task-drawer';
import { NewTaskDialog } from '@/components/new-task-dialog';
import { AiBreakdownDialog } from '@/components/ai-breakdown-dialog';
import { useTasks } from '@/lib/use-tasks';
import {
  matchesQuery,
  nextUp,
  statusMeta,
  type Status,
} from '@/lib/tasks';
import { cn } from '@/lib/utils';

type ViewMode = 'board' | 'list';

const LIST_GRID =
  'flex items-center gap-3 border-b border-border bg-muted/40 px-4 py-2 text-[11px] font-medium uppercase tracking-wide text-muted-foreground';

export function MainContent({ onOpenMenu }: { onOpenMenu: () => void }) {
  const {
    tasks,
    addTask,
    updateTask,
    moveTask,
    deleteTask,
    addComment,
    breakDown,
    toggleSubtask,
    reset,
  } = useTasks();

  const [query, setQuery] = useState('');
  const [view, setView] = useState<ViewMode>('board');
  const [createOpen, setCreateOpen] = useState(false);
  const [createStatus, setCreateStatus] = useState<Status>('todo');
  const [aiOpen, setAiOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState('');

  const selected = tasks.find((task) => task.id === selectedId) ?? null;
  const filtered = tasks.filter((task) => matchesQuery(task, query));
  const suggestion = query ? undefined : nextUp(tasks);
  const noMatches = query.trim().length > 0 && filtered.length === 0;

  function openCreate(status: Status) {
    setCreateStatus(status);
    setCreateOpen(true);
  }

  function handleMove(id: string, status: Status) {
    const task = tasks.find((item) => item.id === id);
    moveTask(id, status);
    if (task) {
      setAnnouncement(
        `“${task.title}” moved to ${statusMeta(status).title}.`,
      );
    }
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (typing) return;
      if (
        event.key.toLowerCase() === 'n' &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey
      ) {
        event.preventDefault();
        openCreate('todo');
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
      <TopBar
        query={query}
        onQueryChange={setQuery}
        onOpenMenu={onOpenMenu}
        onResetData={() => {
          reset();
          setQuery('');
          setAnnouncement('Demo data restored.');
        }}
      />

      <div className="flex h-12 shrink-0 items-center gap-3 border-b border-border bg-background px-3 md:px-6">
        <div className="flex items-center gap-2">
          <span className="hidden text-[11px] font-medium uppercase tracking-wide text-muted-foreground sm:inline">
            View
          </span>
          <div
            role="tablist"
            aria-label="View mode"
            className="flex items-center gap-0.5 rounded-md bg-muted p-0.5"
          >
            <ViewTab
              active={view === 'board'}
              onClick={() => setView('board')}
              icon={LayoutGrid}
              label="Board"
            />
            <ViewTab
              active={view === 'list'}
              onClick={() => setView('list')}
              icon={List}
              label="List"
            />
          </div>
        </div>

        {query.trim() && (
          <span className="truncate text-xs text-muted-foreground">
            {filtered.length} {filtered.length === 1 ? 'result' : 'results'} for
            “{query.trim()}”
          </span>
        )}

        <div className="ml-auto flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="hidden h-8 gap-1.5 text-xs sm:inline-flex"
            onClick={() => setAiOpen(true)}
          >
            <Sparkles className="h-3.5 w-3.5 text-purple-400" />
            Break down
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 sm:hidden"
            onClick={() => setAiOpen(true)}
            aria-label="Break down a goal"
          >
            <Sparkles className="h-4 w-4 text-purple-400" />
          </Button>
          <Button
            size="sm"
            className="h-8 gap-1.5 text-xs"
            onClick={() => openCreate('todo')}
          >
            <Plus className="h-3.5 w-3.5" />
            New task
          </Button>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col">
        {suggestion && (
          <NextUp
            task={suggestion}
            onOpen={setSelectedId}
            onStart={(id) => {
              moveTask(id, 'in-progress');
              setAnnouncement(
                `“${suggestion.title}” moved to In progress.`,
              );
            }}
          />
        )}

        <div className="min-h-0 flex-1">
          {noMatches ? (
            <div className="grid h-full place-items-center p-6">
              <div className="max-w-sm text-center">
                <p className="text-sm font-medium">
                  No tasks match “{query.trim()}”
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Search titles, notes, assignees, or status.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-3"
                  onClick={() => setQuery('')}
                >
                  Clear search
                </Button>
              </div>
            </div>
          ) : tasks.length === 0 ? (
            <EmptyBoard
              onCreate={() => openCreate('todo')}
              onBreakDown={() => setAiOpen(true)}
            />
          ) : view === 'board' ? (
            <KanbanBoard
              tasks={filtered}
              onOpen={setSelectedId}
              onMove={handleMove}
              onCreate={openCreate}
            />
          ) : (
            <div className="h-full overflow-y-auto px-3 py-4 md:px-6">
              <div className="overflow-hidden rounded-lg border border-border bg-card">
                <div className={cn(LIST_GRID, 'hidden md:flex')} aria-hidden>
                  <div className="flex-1">Task</div>
                  <div className="w-[128px]">Status</div>
                  <div className="w-[76px]">Priority</div>
                  <div className="w-[84px]">Due</div>
                  <div className="w-6" />
                </div>
                {filtered.map((task) => (
                  <TaskListRow
                    key={task.id}
                    task={task}
                    onOpen={setSelectedId}
                    onMove={handleMove}
                  />
                ))}
                {filtered.length === 0 && (
                  <div className="p-6 text-center text-sm text-muted-foreground">
                    No tasks in this view.
                  </div>
                )}
              </div>
              {view === 'list' && (
                <div className="mt-3 flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 gap-1.5 text-xs"
                    onClick={() => openCreate('todo')}
                  >
                    <SquarePen className="h-3.5 w-3.5" />
                    New task
                  </Button>
                  <span className="text-[11px] text-muted-foreground">
                    Press N anywhere to capture a task.
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <Button
        size="icon"
        className="fixed bottom-5 right-5 z-20 h-12 w-12 rounded-full shadow-lg md:hidden"
        onClick={() => openCreate('todo')}
        aria-label="New task"
      >
        <Plus className="h-5 w-5" />
      </Button>

      <NewTaskDialog
        key={createOpen ? `new-${createStatus}` : 'new-closed'}
        open={createOpen}
        onOpenChange={setCreateOpen}
        defaultStatus={createStatus}
        onCreate={(input) => {
          addTask(input);
          setAnnouncement(`Task “${input.title}” created.`);
        }}
      />

      <AiBreakdownDialog
        key={aiOpen ? 'ai-open' : 'ai-closed'}
        open={aiOpen}
        onOpenChange={setAiOpen}
        onCreate={(items) => {
          items.forEach((item) => addTask({ ...item, status: 'todo' }));
          setAnnouncement(`Added ${items.length} tasks from your goal.`);
        }}
      />

      <TaskDrawer
        key={selected?.id ?? 'no-task'}
        task={selected}
        onClose={() => setSelectedId(null)}
        onUpdate={updateTask}
        onMove={handleMove}
        onDelete={(id) => {
          deleteTask(id);
          setAnnouncement('Task deleted.');
          setSelectedId(null);
        }}
        onBreakDown={(id) => {
          breakDown(id);
          setAnnouncement('Subtasks generated.');
        }}
        onToggleSubtask={toggleSubtask}
        onAddComment={addComment}
      />

      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>
    </div>
  );
}

function ViewTab({
  active,
  onClick,
  icon: Icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        'inline-flex h-7 items-center gap-1.5 rounded px-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        active
          ? 'bg-background text-foreground shadow-sm'
          : 'text-muted-foreground hover:text-foreground',
      )}
    >
      <Icon className="h-3.5 w-3.5" />
      {label}
    </button>
  );
}

function EmptyBoard({
  onCreate,
  onBreakDown,
}: {
  onCreate: () => void;
  onBreakDown: () => void;
}) {
  return (
    <div className="grid h-full place-items-center p-6">
      <div className="w-full max-w-sm rounded-lg border border-dashed border-border p-6 text-center">
        <p className="text-sm font-medium">No tasks yet</p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          Capture the next thing, or describe a goal and let the breakdown
          create the first three steps.
        </p>
        <div className="mt-4 flex items-center justify-center gap-2">
          <Button size="sm" className="gap-1.5" onClick={onCreate}>
            <Plus className="h-4 w-4" />
            New task
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="gap-1.5"
            onClick={onBreakDown}
          >
            <Sparkles className="h-4 w-4 text-purple-400" />
            Break down a goal
          </Button>
        </div>
      </div>
    </div>
  );
}
