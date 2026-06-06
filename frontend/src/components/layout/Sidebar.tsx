'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FolderOpen, History, Settings, Cpu } from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/projects', label: 'Projects', icon: FolderOpen },
  { href: '/history', label: 'Review History', icon: History },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-60 flex-shrink-0 border-r border-border bg-card flex flex-col">
      <div className="flex items-center gap-2 p-4 border-b border-border">
        <Cpu size={22} className="text-primary" />
        <span className="font-bold text-lg tracking-tight">CodeReview AI</span>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {NAV.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className={cn('flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors', pathname.startsWith(href) && href !== '/dashboard' ? 'bg-primary/20 text-primary' : pathname === href ? 'bg-primary/20 text-primary' : 'text-muted-foreground hover:bg-secondary hover:text-foreground')}>
            <Icon size={16} /> {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
