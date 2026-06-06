'use client';
import { useEffect, useState } from 'react';
import { FolderOpen, GitBranch, MessageSquare } from 'lucide-react';
import { projectsService } from '@/services/projects.service';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import Link from 'next/link';

export function DashboardOverview() {
  const [projectCount, setProjectCount] = useState(0);

  useEffect(() => {
    projectsService.getAll().then((p) => setProjectCount(p.length));
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Projects', value: projectCount, icon: FolderOpen, href: '/projects' },
          { label: 'Reviews Run', value: '—', icon: GitBranch, href: '/history' },
          { label: 'Chat Sessions', value: '—', icon: MessageSquare, href: '/projects' },
        ].map(({ label, value, icon: Icon, href }) => (
          <Link key={label} href={href}>
            <Card className="hover:border-primary/40 transition-colors cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{label}</p>
                  <p className="text-3xl font-bold mt-1">{value}</p>
                </div>
                <Icon size={24} className="text-primary opacity-70" />
              </div>
            </Card>
          </Link>
        ))}
      </div>
      <Card>
        <CardHeader><CardTitle>Quick Start</CardTitle></CardHeader>
        <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
          <li>Create a project</li>
          <li>Upload your source files (ZIP or individual files)</li>
          <li>Choose a review template (Security, Performance, or Code Quality)</li>
          <li>Run the AI review and explore findings</li>
          <li>Use the Chat feature to ask questions about your code</li>
        </ol>
      </Card>
    </div>
  );
}
