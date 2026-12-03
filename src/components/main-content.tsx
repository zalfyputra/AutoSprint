'use client';

import { useState } from 'react';
import { LayoutGrid, List, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { KanbanBoard } from '@/components/kanban-board';
import { TaskListRow } from '@/components/task-list-row';

type ViewMode = 'board' | 'list';

const mockTasks = [
  { id: '1', title: 'Design new landing page', priority: 'high' as const, assignee: 'JD', comments: 3, dueDate: 'Nov 12', status: 'To Do' },
  { id: '2', title: 'Fix login bug', priority: 'high' as const, assignee: 'SM', comments: 1, dueDate: 'Nov 10', status: 'To Do' },
  { id: '3', title: 'Implement AI task breakdown', priority: 'medium' as const, assignee: 'ZP', comments: 5, dueDate: 'Nov 15', status: 'In Progress' },
  { id: '4', title: 'Update documentation', priority: 'low' as const, assignee: 'AB', dueDate: 'Nov 11', status: 'Review' },
  { id: '5', title: 'Setup project structure', priority: 'high' as const, assignee: 'ZP', dueDate: 'Nov 9', status: 'Done' },
];

export function MainContent() {
  const [viewMode, setViewMode] = useState<ViewMode>('board');

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="h-12 border-b border-border bg-background flex items-center justify-between px-6">
        <div className="flex items-center gap-1 p-1 bg-muted rounded-md">
          <Button 
            variant={viewMode === 'board' ? 'secondary' : 'ghost'} 
            size="sm" 
            className="h-8 gap-2"
            onClick={() => setViewMode('board')}
          >
            <LayoutGrid className="h-4 w-4" />
            Board
          </Button>
          <Button 
            variant={viewMode === 'list' ? 'secondary' : 'ghost'} 
            size="sm" 
            className="h-8 gap-2"
            onClick={() => setViewMode('list')}
          >
            <List className="h-4 w-4" />
            List
          </Button>
        </div>

        <Button size="sm" className="gap-2">
          <Plus className="h-4 w-4" />
          New Task
        </Button>
      </div>

      <div className="flex-1 overflow-hidden">
        {viewMode === 'board' ? (
          <KanbanBoard />
        ) : (
          <div className="h-full overflow-y-auto p-6">
            <div className="rounded-lg border border-border bg-card">
              <div className="flex items-center gap-4 p-4 border-b border-border bg-muted/50 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                <div className="flex-1">Task</div>
                <div className="flex items-center gap-6 shrink-0">
                  <div className="w-20 text-center">Priority</div>
                  <div className="w-32">Details</div>
                  <div className="w-8">User</div>
                </div>
              </div>
              {mockTasks.map(task => (
                <TaskListRow key={task.id} {...task} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
