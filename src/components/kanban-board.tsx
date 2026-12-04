'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TaskCard } from '@/components/task-card';
import { COLUMNS, type Status, type Task } from '@/lib/tasks';
import { cn } from '@/lib/utils';

interface KanbanBoardProps {
  tasks: Task[];
  onOpen: (id: string) => void;
  onMove: (id: string, status: Status) => void;
  onCreate: (status: Status) => void;
}

export function KanbanBoard({
  tasks,
  onOpen,
  onMove,
  onCreate,
}: KanbanBoardProps) {
  const [dragOver, setDragOver] = useState<Status | null>(null);

  return (
    <div className="flex h-full snap-x snap-mandatory gap-4 overflow-x-auto px-4 py-4 md:gap-5 md:px-6">
      {COLUMNS.map((column) => {
        const columnTasks = tasks.filter((task) => task.status === column.id);
        const isDropTarget = dragOver === column.id;
        const muted = column.id === 'done';

        return (
          <section
            key={column.id}
            aria-label={`${column.title}, ${columnTasks.length} tasks`}
            className="relative flex h-full w-[280px] shrink-0 snap-start flex-col md:w-auto md:min-w-[220px] md:flex-1 [&:not(:first-child)]:md:before:absolute [&:not(:first-child)]:md:before:-left-2.5 [&:not(:first-child)]:md:before:top-0 [&:not(:first-child)]:md:before:h-full [&:not(:first-child)]:md:before:w-px [&:not(:first-child)]:md:before:bg-border/60"
          >
            <header className="flex h-9 shrink-0 items-center gap-2 px-1">
              <span className={cn('h-1.5 w-1.5 rounded-full', column.dot)} />
              <h2
                className={cn(
                  'text-sm font-semibold tracking-tight',
                  muted ? 'text-muted-foreground' : 'text-foreground',
                )}
              >
                {column.title}
              </h2>
              <span className="rounded bg-muted px-1.5 py-0.5 text-[11px] tabular-nums text-muted-foreground">
                {columnTasks.length}
              </span>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onCreate(column.id)}
                aria-label={`Add task to ${column.title}`}
                className="ml-auto h-7 w-7 text-muted-foreground"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </header>

            <div
              onDragOver={(event) => {
                if (!event.dataTransfer.types.includes('text/plain')) return;
                event.preventDefault();
                event.dataTransfer.dropEffect = 'move';
                setDragOver(column.id);
              }}
              onDragLeave={(event) => {
                if (
                  event.currentTarget.contains(
                    event.relatedTarget as Node | null,
                  )
                ) {
                  return;
                }
                setDragOver(null);
              }}
              onDrop={(event) => {
                event.preventDefault();
                const id = event.dataTransfer.getData('text/plain');
                setDragOver(null);
                if (id) onMove(id, column.id);
              }}
              className={cn(
                'mt-1 min-h-0 flex-1 space-y-2 overflow-y-auto rounded-lg p-1.5 transition-colors',
                isDropTarget && 'bg-accent/60 ring-1 ring-inset ring-ring/40',
                muted && 'opacity-90',
              )}
            >
              {columnTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onOpen={onOpen}
                  onMove={onMove}
                />
              ))}

              {columnTasks.length === 0 && (
                <div className="rounded-lg border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
                  {isDropTarget
                    ? 'Release to move here'
                    : column.id === 'done'
                      ? 'Completed work lands here'
                      : 'Drop a task here'}
                  {' · '}
                  <button
                    type="button"
                    onClick={() => onCreate(column.id)}
                    className="underline underline-offset-4 hover:text-foreground"
                  >
                    add one
                  </button>
                </div>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
