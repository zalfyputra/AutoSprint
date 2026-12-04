'use client';

import { ChevronDown, Sparkles, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { StatusMenu } from '@/components/status-menu';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { PRIORITIES, priorityMeta, type Priority, type Task } from '@/lib/tasks';
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface TaskDrawerProps {
  task: Task | null;
  onClose: () => void;
  onUpdate: (id: string, patch: Partial<Task>) => void;
  onMove: (id: string, status: Task['status']) => void;
  onDelete: (id: string) => void;
  onBreakDown: (id: string) => void;
  onToggleSubtask: (taskId: string, subtaskId: string) => void;
  onAddComment: (id: string, body: string) => void;
}

export function TaskDrawer({
  task,
  onClose,
  onUpdate,
  onMove,
  onDelete,
  onBreakDown,
  onToggleSubtask,
  onAddComment,
}: TaskDrawerProps) {
  const [comment, setComment] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <Sheet
      open={Boolean(task)}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
          setConfirmDelete(false);
          setComment('');
        }
      }}
    >
      <SheetContent className="w-full gap-0 p-0 sm:max-w-md">
        {task && (
          <>
            <SheetHeader className="border-b border-border p-4 pr-12">
              <SheetTitle className="sr-only">Task details</SheetTitle>
              <SheetDescription className="sr-only">
                Edit the task, change its status, and add notes.
              </SheetDescription>
              <div className="flex items-center gap-2">
                <StatusMenu
                  compact
                  status={task.status}
                  onChange={(status) => onMove(task.id, status)}
                  label="Status"
                />
                <span className="text-[11px] text-muted-foreground">
                  Task {task.id.slice(0, 4)}
                </span>
              </div>
            </SheetHeader>

            <div className="flex-1 space-y-5 overflow-y-auto p-4">
              <div className="space-y-1.5">
                <Label htmlFor="task-title" className="sr-only">
                  Title
                </Label>
                <Input
                  id="task-title"
                  value={task.title}
                  onChange={(event) =>
                    onUpdate(task.id, { title: event.target.value })
                  }
                  className="h-auto border-0 bg-transparent px-0 text-base font-semibold shadow-none focus-visible:ring-0"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">
                    Priority
                  </Label>
                  <PriorityMenu
                    value={task.priority}
                    onChange={(priority) => onUpdate(task.id, { priority })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="task-assignee"
                    className="text-xs text-muted-foreground"
                  >
                    Assignee
                  </Label>
                  <Input
                    id="task-assignee"
                    value={task.assignee ?? ''}
                    maxLength={3}
                    placeholder="JD"
                    onChange={(event) =>
                      onUpdate(task.id, {
                        assignee:
                          event.target.value.toUpperCase() || undefined,
                      })
                    }
                    className="h-8 text-xs uppercase"
                  />
                </div>
                <div className="col-span-2 space-y-1.5">
                  <Label
                    htmlFor="task-due"
                    className="text-xs text-muted-foreground"
                  >
                    Due date
                  </Label>
                  <Input
                    id="task-due"
                    type="date"
                    value={task.dueDate ?? ''}
                    onChange={(event) =>
                      onUpdate(task.id, {
                        dueDate: event.target.value || undefined,
                      })
                    }
                    className="h-8 text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="task-description"
                  className="text-xs text-muted-foreground"
                >
                  Notes
                </Label>
                <Textarea
                  id="task-description"
                  value={task.description}
                  placeholder="Context, links, acceptance criteria…"
                  onChange={(event) =>
                    onUpdate(task.id, { description: event.target.value })
                  }
                  className="min-h-24 text-sm"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-medium text-muted-foreground">
                    Subtasks
                  </h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 gap-1.5 px-2 text-xs"
                    onClick={() => onBreakDown(task.id)}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {task.subtasks.length > 0 ? 'Regenerate' : 'Break down'}
                  </Button>
                </div>

                {task.subtasks.length === 0 ? (
                  <p className="rounded-md border border-dashed border-border p-3 text-xs text-muted-foreground">
                    Split this task into steps. The prototype uses a local
                    template — no model is connected yet.
                  </p>
                ) : (
                  <ul className="space-y-1.5">
                    {task.subtasks.map((subtask) => (
                      <li key={subtask.id} className="flex items-start gap-2">
                        <Checkbox
                          id={`sub-${subtask.id}`}
                          checked={subtask.done}
                          onCheckedChange={() =>
                            onToggleSubtask(task.id, subtask.id)
                          }
                          className="mt-0.5"
                        />
                        <label
                          htmlFor={`sub-${subtask.id}`}
                          className={cn(
                            'text-sm leading-snug',
                            subtask.done && 'text-muted-foreground line-through',
                          )}
                        >
                          {subtask.title}
                        </label>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-medium text-muted-foreground">
                  Comments · {task.comments.length}
                </h3>
                <ul className="space-y-2">
                  {task.comments.map((item) => (
                    <li
                      key={item.id}
                      className="rounded-md border border-border bg-muted/30 p-2.5 text-sm"
                    >
                      <p className="text-xs font-medium text-foreground">
                        {item.author}
                      </p>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                        {item.body}
                      </p>
                    </li>
                  ))}
                  {task.comments.length === 0 && (
                    <li className="text-xs text-muted-foreground">
                      No comments yet.
                    </li>
                  )}
                </ul>
                <form
                  className="flex items-center gap-2"
                  onSubmit={(event) => {
                    event.preventDefault();
                    if (!comment.trim()) return;
                    onAddComment(task.id, comment);
                    setComment('');
                  }}
                >
                  <Input
                    value={comment}
                    onChange={(event) => setComment(event.target.value)}
                    placeholder="Write a comment…"
                    aria-label="Comment"
                    className="h-8 text-sm"
                  />
                  <Button type="submit" size="sm" className="h-8">
                    Post
                  </Button>
                </form>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-border p-3">
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  'gap-2 text-xs text-muted-foreground',
                  confirmDelete &&
                    'text-destructive hover:bg-destructive/10 hover:text-destructive',
                )}
                onClick={() => {
                  if (!confirmDelete) {
                    setConfirmDelete(true);
                    return;
                  }
                  onDelete(task.id);
                  onClose();
                  setConfirmDelete(false);
                }}
              >
                <Trash2 className="h-3.5 w-3.5" />
                {confirmDelete ? 'Click again to delete' : 'Delete task'}
              </Button>
              <Button size="sm" variant="secondary" onClick={onClose}>
                Done
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function PriorityMenu({
  value,
  onChange,
}: {
  value: Priority;
  onChange: (value: Priority) => void;
}) {
  const current = priorityMeta(value);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            className="h-8 w-full justify-between px-2.5 text-xs font-normal"
            aria-label="Priority"
          />
        }
      >
        <span className="flex items-center gap-1.5">
          <span className={cn('h-1.5 w-1.5 rounded-full', current.dot)} />
          {current.label}
        </span>
        <ChevronDown className="h-3 w-3 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-36">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="text-[11px] font-normal text-muted-foreground">
            Priority
          </DropdownMenuLabel>
          {PRIORITIES.map((priority) => (
            <DropdownMenuItem
              key={priority.id}
              disabled={priority.id === value}
              onClick={() => onChange(priority.id)}
            >
              <span className={cn('h-1.5 w-1.5 rounded-full', priority.dot)} />
              {priority.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
