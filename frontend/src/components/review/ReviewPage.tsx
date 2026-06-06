'use client';
import { useState, useEffect } from 'react';
import { filesService } from '@/services/files.service';
import { reviewsService } from '@/services/reviews.service';
import { aiService } from '@/services/ai.service';
import { ReviewResult } from './ReviewResult';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import type { File as ProjectFile, Review, AiProvider } from '@/types';
import toast from 'react-hot-toast';

const TEMPLATES = [
  { id: 'security', label: 'Security Review', desc: 'Auth, injection, credentials' },
  { id: 'performance', label: 'Performance Review', desc: 'Speed, queries, rendering' },
  { id: 'code_quality', label: 'Code Quality Review', desc: 'Naming, structure, readability' },
  { id: 'technical_debt', label: 'Technical Debt', desc: 'High, medium, low priority debt' },
  { id: 'architecture', label: 'Architecture Analysis', desc: 'Structure, patterns, coupling' },
];

export function ReviewPage({ projectId }: { projectId: string }) {
  const [files, setFiles] = useState<ProjectFile[]>([]);
  const [providers, setProviders] = useState<AiProvider[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<Set<string>>(new Set());
  const [template, setTemplate] = useState('code_quality');
  const [providerId, setProviderId] = useState<string>('');
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<Review | null>(null);

  useEffect(() => {
    filesService.getAll(projectId).then(setFiles);
    aiService.getProviders().then((p) => { setProviders(p); if (p.length) setProviderId(p[0].id); });
  }, [projectId]);

  const toggleFile = (id: string) => setSelectedFiles((prev) => { const s = new Set(prev); s.has(id) ? s.delete(id) : s.add(id); return s; });
  const selectAll = () => setSelectedFiles(new Set(files.map((f) => f.id)));

  const runReview = async () => {
    if (selectedFiles.size === 0) { toast.error('Select at least one file'); return; }
    setRunning(true);
    try {
      const review = await reviewsService.create(projectId, template, Array.from(selectedFiles), undefined, providerId || undefined);
      setResult(review);
    } catch { toast.error('Review failed — check your AI provider settings'); }
    finally { setRunning(false); }
  };

  if (result) return <ReviewResult review={result} onBack={() => setResult(null)} />;

  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-2xl font-bold">Run AI Review</h1>
      <Card>
        <CardHeader><CardTitle>1. Choose Template</CardTitle></CardHeader>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {TEMPLATES.map((t) => (
            <button key={t.id} onClick={() => setTemplate(t.id)} className={`p-3 rounded-md border text-left transition-colors ${template === t.id ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'}`}>
              <p className="font-medium text-sm">{t.label}</p>
              <p className="text-xs text-muted-foreground mt-1">{t.desc}</p>
            </button>
          ))}
        </div>
      </Card>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>2. Select Files</CardTitle>
            <button onClick={selectAll} className="text-xs text-primary hover:underline">Select All</button>
          </div>
        </CardHeader>
        <div className="space-y-1 max-h-48 overflow-y-auto">
          {files.map((f) => (
            <label key={f.id} className="flex items-center gap-3 p-2 rounded hover:bg-secondary cursor-pointer">
              <input type="checkbox" checked={selectedFiles.has(f.id)} onChange={() => toggleFile(f.id)} className="accent-primary" />
              <span className="text-sm font-mono truncate">{f.filename}</span>
              <span className="text-xs text-muted-foreground ml-auto">{f.language}</span>
            </label>
          ))}
          {files.length === 0 && <p className="text-sm text-muted-foreground px-2">No files in this project yet</p>}
        </div>
      </Card>
      {providers.length > 0 && (
        <Card>
          <CardHeader><CardTitle>3. AI Provider</CardTitle></CardHeader>
          <select value={providerId} onChange={(e) => setProviderId(e.target.value)} className="w-full rounded-md border border-border bg-secondary px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
            {providers.map((p) => <option key={p.id} value={p.id}>{p.name} — {p.model}</option>)}
          </select>
        </Card>
      )}
      <Button onClick={runReview} loading={running} className="w-full">
        {running ? 'Running AI Review…' : 'Run Review'}
      </Button>
    </div>
  );
}