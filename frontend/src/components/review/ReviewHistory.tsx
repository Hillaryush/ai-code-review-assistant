'use client';
import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { useProjects } from '@/hooks/useProjects';
import { reviewsService } from '@/services/reviews.service';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { format } from 'date-fns';
import type { Review } from '@/types';

export function ReviewHistory() {
  const { projects } = useProjects();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const loadAll = async () => {
      const all = await Promise.all(projects.map((p) => reviewsService.getAll(p.id, search)));
      setReviews(all.flat().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    };
    if (projects.length) loadAll();
  }, [projects, search]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Review History</h1>
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search reviews..." className="w-full pl-9 h-10 rounded-md border border-border bg-secondary text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
      </div>
      <div className="space-y-3">
        {reviews.map((r) => (
          <Card key={r.id} className="hover:border-primary/30 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{r.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{format(new Date(r.createdAt), 'MMM d, yyyy HH:mm')}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge>{r.template}</Badge>
                <span className="text-sm text-muted-foreground">{r.issues?.length ?? 0} issues</span>
              </div>
            </div>
          </Card>
        ))}
        {reviews.length === 0 && <Card className="text-center py-10 text-muted-foreground">No reviews found</Card>}
      </div>
    </div>
  );
}
