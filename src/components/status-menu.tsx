'use client';

import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { COLUMNS, type Status } from '@/lib/tasks';
import { cn } from '@/lib/utils';

export function StatusMenu({
  status,
  onChange,
  compact = false,
  label = 'Change status',
}: {
  status: Status;
  onChange: (status: Status) => void;
  compact?: boolean;
  label?: string;
}) {
  const current = COLUMNS.find((c) => c.id === status) ?? COLUMNS[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            size={compact ? 'sm' : 'default'}
            className={cn(
              'gap-1.5 border-border/80 bg-transparent text-xs font-normal text-muted-foreground',
              compact ? 'h-7 px-2' : 'h-8 w-full justify-between px-2.5',
            )}
            aria-label={label}
          />
        }
      >
        <span className="flex min-w-0 items-center gap-1.5">
          <span className={cn('h-1.5 w-1.5 shrink-0 rounded-full', current.dot)} />
          <span className="truncate">{current.title}</span>
        </span>
        <ChevronDown className="h-3 w-3 shrink-0" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-40">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="text-[11px] font-normal text-muted-foreground">
            Move to
          </DropdownMenuLabel>
          {COLUMNS.map((column) => (
            <DropdownMenuItem
              key={column.id}
              disabled={column.id === status}
              onClick={() => onChange(column.id)}
            >
              <span className={cn('h-1.5 w-1.5 rounded-full', column.dot)} />
              {column.title}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
