'use client';

import { CheckSquare, Home, Settings, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

function NavItem({
  icon: Icon,
  label,
  active,
  disabled,
  onClick,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}) {
  const button = (
    <Button
      variant="ghost"
      disabled={disabled}
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'h-9 w-full justify-start gap-2.5 px-2.5 text-sm text-muted-foreground',
        active && 'bg-sidebar-accent text-sidebar-accent-foreground',
      )}
    >
      <Icon className="h-4 w-4" />
      {label}
    </Button>
  );

  if (!disabled) return button;

  return (
    <Tooltip>
      <TooltipTrigger render={button} />
      <TooltipContent side="right">Coming in a later build</TooltipContent>
    </Tooltip>
  );
}

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex h-14 items-center gap-2 border-b border-sidebar-border px-4">
        <span className="grid h-6 w-6 place-items-center rounded-md bg-foreground text-[11px] font-bold text-background">
          AS
        </span>
        <span className="text-sm font-semibold tracking-tight">AutoSprint</span>
      </div>

      <div className="border-b border-sidebar-border px-4 py-3">
        <p className="text-xs text-muted-foreground">Workspace</p>
        <p className="mt-0.5 truncate text-sm font-medium">Personal</p>
        <p className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-muted px-2 py-1 text-[11px] text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Sprint 12 · current
        </p>
      </div>

      <nav className="flex-1 space-y-1 p-2" aria-label="Main">
        <NavItem
          icon={CheckSquare}
          label="Tasks"
          active
          onClick={onNavigate}
        />
        <NavItem icon={Home} label="Dashboard" disabled />
        <NavItem icon={Users} label="Team" disabled />
      </nav>

      <div className="space-y-1 border-t border-sidebar-border p-2">
        <NavItem icon={Settings} label="Settings" disabled />
        <p className="px-2.5 pt-1 text-[11px] leading-relaxed text-muted-foreground">
          <kbd className="rounded border border-border px-1">⌘K</kbd> search ·{' '}
          <kbd className="rounded border border-border px-1">N</kbd> new task
        </p>
      </div>
    </div>
  );
}

export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-sidebar-border md:block">
      <SidebarContent />
    </aside>
  );
}
