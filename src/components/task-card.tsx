'use client';

import { useState } from 'react';
import { Clock, GripVertical, MessageSquare, MoreHorizontal } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  COLUMNS,
  dueMeta,
  isOverdue,
  priorityMeta,
  type Status,
  type Task,
} from '@/lib/tasks';
import { cn } from '@/lib/utils';

interface TaskCardProps {
  task: Task;
  onOpen: (id: string) => void;
  onMove: (id: string, status: Status) => void;
}

export function TaskCard({ task, onOpen, onMove }: TaskCardProps) {
  const [dragging, setDragging] = useState(false);
  const priority = priorityMeta(task.priority);
  const due = dueMeta(task.dueDate);
  const done = task.status === 'done';

  return (
    <article
      draggable
      onDragStart={(event) => {
        event.dataTransfer.setData('text/plain', task.id);
        event.dataTransfer.effectAllowed = 'move';
        setDragging(true);
      }}
      onDragEnd={() => setDragging(false)}
      className={cn(
        'group relative rounded-lg border border-border bg-card p-3 shadow-sm transition-[border-color,box-shadow,opacity] duration-150',
        'hover:border-border/80 hover:shadow-md',
        dragging && 'opacity-40',
        done && 'opacity-70',
      )}
    >
      <div className="flex items-start gap-1.5">
        <GripVertical
          aria-hidden
          className="mt-0.5 h-3.5 w-3.5 shrink-0 cursor-grab text-muted-foreground/40 opacity-0 transition-opacity group-hover:opacity-100"
        />
        <button
          type="button"
          onClick={() => onOpen(task.id)}
          className="min-w-0 flex-1 rounded-sm pr-5 text-left text-sm font-medium leading-snug underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
        >
          {task.title}
        </button>
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1.5">
          <span
            className={cn(
              'inline-flex shrink-0 items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium ring-1 ring-inset',
              priority.chip,
            )}
          >
            <span className={cn('h-1 w-1 rounded-full', priority.dot)} />
            {priority.label}
          </span>
          {due && (
            <span
              className={cn(
                'inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[11px]',
                due.tone === 'overdue' && !done
                  ? 'text-red-400'
                  : 'text-muted-foreground',
              )}
            >
              <Clock className="h-3 w-3" />
              {due.label}
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {task.comments.length > 0 && (
            <span className="inline-flex items-center gap-0.5 text-[11px] text-muted-foreground">
              <MessageSquare className="h-3 w-3" />
              {task.comments.length}
            </span>
          )}
          {task.assignee && (
            <Avatar className="h-5 w-5">
              <AvatarFallback className="text-[11px]">
                {task.assignee}
              </AvatarFallback>
            </Avatar>
          )}
        </div>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-1.5 top-1.5 h-6 w-6 text-muted-foreground opacity-100 focus-visible:opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100"
              aria-label={`Move “${task.title}” to another status`}
            />
          }
        >
          <MoreHorizontal className="h-3.5 w-3.5" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40">
          <DropdownMenuGroup>
            <DropdownMenuLabel className="text-[11px] font-normal text-muted-foreground">
              Move to
            </DropdownMenuLabel>
            {COLUMNS.map((column) => (
              <DropdownMenuItem
                key={column.id}
                disabled={column.id === task.status}
                onClick={() => onMove(task.id, column.id)}
              >
                <span className={cn('h-1.5 w-1.5 rounded-full', column.dot)} />
                {column.title}
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      {isOverdue(task) && (
        <span className="sr-only">This task is overdue.</span>
      )}
    </article>
  );
}
