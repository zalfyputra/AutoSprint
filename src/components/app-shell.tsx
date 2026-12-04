'use client';

import { useState } from 'react';
import { Sidebar, SidebarContent } from '@/components/sidebar';
import { MainContent } from '@/components/main-content';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from '@/components/ui/sheet';

export function AppShell() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex h-dvh overflow-hidden bg-background">
      <Sidebar />

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent
          side="left"
          className="w-72 max-w-[85vw] gap-0 p-0 sm:max-w-[85vw]"
          showCloseButton={false}
        >
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <SheetDescription className="sr-only">
            Workspace navigation
          </SheetDescription>
          <SidebarContent onNavigate={() => setMenuOpen(false)} />
        </SheetContent>
      </Sheet>

      <MainContent onOpenMenu={() => setMenuOpen(true)} />
    </div>
  );
}
