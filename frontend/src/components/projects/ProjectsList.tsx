'use client';
import { useState } from 'react';
import { Plus, Trash2, FolderOpen, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useProjects } from '@/hooks/useProjects';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

export function ProjectsList() {
  const { projects, loading, create, remove } = useProjects();
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', description: '' });
  const [creating, setCreating] = useState(false);

  const handleCreate = async () => {
    if (!form.name.trim()) return;
    setCreating(true);
    try { await create(form.name, form.description); setModalOpen(false); setForm({ name: '', description: '' }); toast.success('Project created'); }
    catch { toast.error('Failed to create project'); }
    finally { setCreating(false); }
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (!confirm('Delete this project and all its files?')) return;
    try { await remove(id); toast.success('Project deleted'); }
    catch { toast.error('Failed to delete'); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Projects</h1>
        <Button onClick={() => setModalOpen(true)}><Plus size={16} /> New Project</Button>
      </div>
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1,2,3].map((i) => <div key={i} className="h-32 rounded-lg border border-border bg-card animate-pulse" />)}
        </div>
      ) : projects.length === 0 ? (
        <Card className="text-center py-12">
          <FolderOpen size={48} className="mx-auto mb-3 text-muted-foreground" />
          <p className="text-muted-foreground">No projects yet. Create your first one!</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p) => (
            <Link key={p.id} href={`/projects/${p.id}`}>
              <Card className="hover:border-primary/40 transition-colors cursor-pointer group">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold truncate">{p.name}</h3>
                  <button onClick={(e) => handleDelete(p.id, e)} className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition-opacity"><Trash2 size={14} /></button>
                </div>
                {p.description && <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{p.description}</p>}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{format(new Date(p.createdAt), 'MMM d, yyyy')}</span>
                  <ArrowRight size={14} className="text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="New Project">
        <div className="space-y-4">
          <Input label="Project Name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Portfolio Website" />
          <div className="space-y-1">
            <label className="text-sm font-medium">Description (optional)</label>
            <textarea value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} placeholder="Brief description..." className="w-full h-24 rounded-md border border-border bg-secondary px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
          </div>
          <Button className="w-full" onClick={handleCreate} loading={creating}>Create Project</Button>
        </div>
      </Modal>
    </div>
  );
}
