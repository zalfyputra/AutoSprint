'use client';

import { Clock } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { StatusMenu } from '@/components/status-menu';
import {
  dueMeta,
  priorityMeta,
  type Status,
  type Task,
} from '@/lib/tasks';
import { cn } from '@/lib/utils';

interface TaskListRowProps {
  task: Task;
  onOpen: (id: string) => void;
  onMove: (id: string, status: Status) => void;
}

export function TaskListRow({ task, onOpen, onMove }: TaskListRowProps) {
  const priority = priorityMeta(task.priority);
  const due = dueMeta(task.dueDate);
  const done = task.status === 'done';

  return (
    <div className="flex items-center gap-3 border-b border-border px-4 py-2.5 last:border-b-0 hover:bg-muted/30">
      <button
        type="button"
        onClick={() => onOpen(task.id)}
        className="line-clamp-2 min-w-0 flex-1 rounded-sm text-left text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:truncate"
        data-done={done}
      >
        <span className={cn(done && 'text-muted-foreground line-through')}>
          {task.title}
        </span>
      </button>

      <div className="w-[128px] shrink-0">
        <StatusMenu
          compact
          status={task.status}
          onChange={(status) => onMove(task.id, status)}
          label={`Move “${task.title}” to another status`}
        />
      </div>

      <div className="hidden w-[76px] shrink-0 sm:block">
        <span
          className={cn(
            'inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium ring-1 ring-inset',
            priority.chip,
          )}
        >
          <span className={cn('h-1 w-1 rounded-full', priority.dot)} />
          {priority.label}
        </span>
      </div>

      <div className="hidden w-[84px] shrink-0 md:block">
        {due ? (
          <span
            className={cn(
              'inline-flex items-center gap-1 text-xs',
              due.tone === 'overdue' && !done
                ? 'text-red-400'
                : 'text-muted-foreground',
            )}
          >
            <Clock className="h-3 w-3" />
            {due.label}
          </span>
        ) : (
          <span className="text-xs text-muted-foreground">—</span>
        )}
      </div>

      <div className="grid w-6 shrink-0 place-items-center">
        {task.assignee ? (
          <Avatar className="h-5 w-5">
            <AvatarFallback className="text-[11px]">
              {task.assignee}
            </AvatarFallback>
          </Avatar>
        ) : (
          <span className="h-5 w-5 rounded-full border border-dashed border-border" />
        )}
      </div>
    </div>
  );
}
