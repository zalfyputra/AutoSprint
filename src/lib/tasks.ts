export type Status = 'todo' | 'in-progress' | 'review' | 'done';
export type Priority = 'high' | 'medium' | 'low';

export interface Comment {
  id: string;
  author: string;
  body: string;
  at: string;
}

export interface Subtask {
  id: string;
  title: string;
  done: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  assignee?: string;
  dueDate?: string;
  comments: Comment[];
  subtasks: Subtask[];
}

export const COLUMNS: { id: Status; title: string; dot: string }[] = [
  { id: 'todo', title: 'To do', dot: 'bg-slate-400' },
  { id: 'in-progress', title: 'In progress', dot: 'bg-blue-400' },
  { id: 'review', title: 'Review', dot: 'bg-amber-400' },
  { id: 'done', title: 'Done', dot: 'bg-emerald-400' },
];

export const PRIORITIES: {
  id: Priority;
  label: string;
  rank: number;
  chip: string;
  dot: string;
}[] = [
  {
    id: 'high',
    label: 'High',
    rank: 0,
    chip: 'bg-red-500/15 text-red-300 ring-red-500/25',
    dot: 'bg-red-400',
  },
  {
    id: 'medium',
    label: 'Medium',
    rank: 1,
    chip: 'bg-amber-500/15 text-amber-300 ring-amber-500/25',
    dot: 'bg-amber-400',
  },
  {
    id: 'low',
    label: 'Low',
    rank: 2,
    chip: 'bg-sky-500/15 text-sky-300 ring-sky-500/25',
    dot: 'bg-sky-400',
  },
];

export function priorityMeta(priority: Priority) {
  return PRIORITIES.find((p) => p.id === priority) ?? PRIORITIES[2];
}

export function statusMeta(status: Status) {
  return COLUMNS.find((c) => c.id === status) ?? COLUMNS[0];
}

export function uid() {
  return Math.random().toString(36).slice(2, 10);
}

let cachedToday: string | null = null;

/** Today as an ISO date. Cached at module load so renders stay deterministic. */
export function todayISO() {
  if (!cachedToday) cachedToday = new Date().toISOString().slice(0, 10);
  return cachedToday;
}

export function todayLabel() {
  return new Date(`${todayISO()}T00:00:00`).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

export function addDays(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

export type DueTone = 'overdue' | 'today' | 'soon' | 'normal';

export function dueMeta(iso?: string): { label: string; tone: DueTone } | null {
  if (!iso) return null;
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return null;

  const today = startOfDay(new Date(`${todayISO()}T00:00:00`));
  const target = startOfDay(date);
  const diff = Math.round((target.getTime() - today.getTime()) / 86_400_000);

  if (diff < 0) {
    return { label: `${Math.abs(diff)}d overdue`, tone: 'overdue' };
  }
  if (diff === 0) return { label: 'Today', tone: 'today' };
  if (diff === 1) return { label: 'Tomorrow', tone: 'soon' };
  if (diff <= 6) {
    return {
      label: date.toLocaleDateString('en-US', { weekday: 'short' }),
      tone: 'soon',
    };
  }
  return {
    label: date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    }),
    tone: 'normal',
  };
}

export function isOverdue(task: Task) {
  return dueMeta(task.dueDate)?.tone === 'overdue' && task.status !== 'done';
}

export function nextUp(tasks: Task[]) {
  return [...tasks]
    .filter((t) => t.status !== 'done')
    .sort((a, b) => {
      const byPriority =
        priorityMeta(a.priority).rank - priorityMeta(b.priority).rank;
      if (byPriority !== 0) return byPriority;
      return (a.dueDate ?? '9999').localeCompare(b.dueDate ?? '9999');
    })[0];
}

export function breakdownSteps(title: string): Subtask[] {
  const subject = title.trim().replace(/[.!?]+$/, '');
  return [
    `Define scope: ${subject}`,
    `Do the work: ${subject}`,
    `Review and ship: ${subject}`,
  ].map((s) => ({ id: uid(), title: s, done: false }));
}

const TODAY = new Date();

function iso(offset: number) {
  const d = new Date(TODAY);
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}

export const INITIAL_TASKS: Task[] = [
  {
    id: 't1',
    title: 'Design new landing page',
    description: 'Hero, pricing section, and a short demo loop.',
    status: 'todo',
    priority: 'high',
    assignee: 'JD',
    dueDate: iso(2),
    comments: [
      {
        id: 'c1',
        author: 'JD',
        body: 'First pass is in Figma, needs a copy review.',
        at: new Date().toISOString(),
      },
    ],
    subtasks: [],
  },
  {
    id: 't2',
    title: 'Fix login bug',
    description: 'Session drops when the tab sleeps. Reproduced on Safari.',
    status: 'todo',
    priority: 'high',
    assignee: 'SM',
    dueDate: iso(-2),
    comments: [
      {
        id: 'c2',
        author: 'SM',
        body: 'Looks like the token refresh races the visibility change.',
        at: new Date().toISOString(),
      },
    ],
    subtasks: [],
  },
  {
    id: 't3',
    title: 'Implement AI task breakdown',
    description: 'Turn a goal into a short, ordered plan.',
    status: 'in-progress',
    priority: 'medium',
    assignee: 'ZP',
    dueDate: iso(5),
    comments: [],
    subtasks: [],
  },
  {
    id: 't4',
    title: 'Update documentation',
    description: 'README still describes the old mock data flow.',
    status: 'review',
    priority: 'low',
    assignee: 'AB',
    dueDate: iso(1),
    comments: [],
    subtasks: [],
  },
  {
    id: 't5',
    title: 'Set up project structure',
    description: 'Next.js app, Tailwind, shadcn primitives.',
    status: 'done',
    priority: 'high',
    assignee: 'ZP',
    dueDate: iso(-5),
    comments: [],
    subtasks: [],
  },
];

export function matchesQuery(task: Task, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [task.title, task.description, task.assignee ?? '', task.status]
    .join(' ')
    .toLowerCase()
    .includes(q);
}
