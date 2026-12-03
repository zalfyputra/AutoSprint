'use client';

import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Clock, MessageSquare } from 'lucide-react';

interface TaskListRowProps {
  title: string;
  priority: 'low' | 'medium' | 'high';
  assignee?: string;
  comments?: number;
  dueDate?: string;
}

export function TaskListRow({ title, priority, assignee, comments, dueDate }: TaskListRowProps) {
  const priorityColors = {
    low: 'bg-green-500/15 text-green-400',
    medium: 'bg-yellow-500/15 text-yellow-400',
    high: 'bg-red-500/15 text-red-400',
  };

  return (
    <div className="flex items-center gap-4 p-4 border-b border-border hover:bg-muted/30 transition-colors cursor-pointer">
      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-sm truncate">{title}</h3>
      </div>
      
      <div className="flex items-center gap-6 shrink-0">
        <Badge className={`${priorityColors[priority]} w-20 justify-center`} variant="secondary">
          {priority}
        </Badge>

        <div className="flex items-center gap-4 text-xs text-muted-foreground w-32">
          {dueDate && (
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {dueDate}
            </div>
          )}
          {comments !== undefined && (
            <div className="flex items-center gap-1">
              <MessageSquare className="h-3 w-3" />
              {comments}
            </div>
          )}
        </div>

        <div className="w-8">
          {assignee && (
            <Avatar className="h-6 w-6">
              <AvatarFallback className="text-xs">{assignee}</AvatarFallback>
            </Avatar>
          )}
        </div>
      </div>
    </div>
  );
}
