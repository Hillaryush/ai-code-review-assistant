import { useState, useEffect } from 'react';
import { projectsService } from '@/services/projects.service';
import type { Project } from '@/types';

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    try { setLoading(true); setProjects(await projectsService.getAll()); }
    catch (e) { setError('Failed to load projects'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const create = async (name: string, description?: string) => {
    const project = await projectsService.create(name, description);
    setProjects((prev) => [project, ...prev]);
    return project;
  };

  const remove = async (id: string) => {
    await projectsService.delete(id);
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  return { projects, loading, error, create, remove, refetch: load };
}
