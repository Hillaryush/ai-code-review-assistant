'use client';
import { ArrowLeft, AlertTriangle, Info, Zap, Shield } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import type { Review } from '@/types';

const SEVERITY_ICONS = { critical: Shield, high: AlertTriangle, medium: Zap, low: Info };

export function ReviewResult({ review, onBack }: { review: Review; onBack: () => void }) {
  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={onBack}><ArrowLeft size={14} /> Back</Button>
        <h1 className="text-2xl font-bold">{review.title}</h1>
      </div>
      <Card>
        <CardHeader><CardTitle>Summary</CardTitle></CardHeader>
        <p className="text-sm text-muted-foreground">{review.summary}</p>
      </Card>
      <Card>
        <CardHeader><CardTitle>Issues ({review.issues?.length ?? 0})</CardTitle></CardHeader>
        <div className="space-y-3">
          {review.issues?.map((issue, i) => {
            const Icon = SEVERITY_ICONS[issue.severity] || Info;
            return (
              <div key={i} className="flex gap-3 p-3 rounded-md bg-secondary">
                <Icon size={16} className="flex-shrink-0 mt-0.5 text-muted-foreground" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm">{issue.title}</span>
                    <Badge severity={issue.severity}>{issue.severity}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{issue.description}</p>
                  {issue.file && <p className="text-xs font-mono text-primary mt-1">{issue.file}{issue.line ? `:${issue.line}` : ''}</p>}
                </div>
              </div>
            );
          })}
          {(!review.issues || review.issues.length === 0) && <p className="text-sm text-muted-foreground">No issues found.</p>}
        </div>
      </Card>
      <Card>
        <CardHeader><CardTitle>Recommendations ({review.recommendations?.length ?? 0})</CardTitle></CardHeader>
        <div className="space-y-2">
          {review.recommendations?.map((r, i) => (
            <div key={i} className="p-3 rounded-md bg-secondary">
              <p className="font-medium text-sm">{r.title}</p>
              <p className="text-xs text-muted-foreground mt-1">{r.description}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
