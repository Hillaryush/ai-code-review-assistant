'use client';
import { LogOut, User } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';

export function Header() {
  const { user, logout } = useAuth();
  return (
    <header className="h-14 border-b border-border bg-card flex items-center justify-end px-6 gap-3">
      {user && <span className="flex items-center gap-2 text-sm text-muted-foreground"><User size={14} /> {user.name}</span>}
      <Button variant="ghost" size="sm" onClick={logout}><LogOut size={14} /> Logout</Button>
    </header>
  );
}
