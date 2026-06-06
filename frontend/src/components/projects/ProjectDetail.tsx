'use client';
import { useState, useEffect } from 'react';
import { Upload, MessageSquare, GitBranch, File } from 'lucide-react';
import Link from 'next/link';
import { projectsService } from '@/services/projects.service';
import { filesService } from '@/services/files.service';
import { FileUploader } from './FileUploader';
import { CodeExplorer } from '@/components/code-explorer/CodeExplorer';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import type { Project, File as ProjectFile } from '@/types';

export function ProjectDetail({ projectId }: { projectId: string }) {
  const [project, setProject] = useState<Project | null>(null);
  const [files, setFiles] = useState<ProjectFile[]>([]);
  const [selectedFile, setSelectedFile] = useState<ProjectFile | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    projectsService.getOne(projectId).then(setProject);
    filesService.getAll(projectId).then(setFiles);
  }, [projectId]);

  const handleUpload = async (uploadedFiles: ProjectFile[]) => {
    setFiles((prev) => [...prev, ...uploadedFiles]);
  };

  if (!project) return <div className="animate-pulse h-8 w-48 bg-card rounded" />;

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold">{project.name}</h1>
          {project.description && <p className="text-muted-foreground mt-1">{project.description}</p>}
        </div>
        <div className="flex gap-2">
          <Link href={`/projects/${projectId}/review`}><Button variant="outline" size="sm"><GitBranch size={14} /> Run Review</Button></Link>
          <Link href={`/projects/${projectId}/chat`}><Button variant="outline" size="sm"><MessageSquare size={14} /> Chat</Button></Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-4">
          <FileUploader projectId={projectId} onUpload={handleUpload} />
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><File size={14} /> Files ({files.length})</CardTitle></CardHeader>
            <CodeExplorer files={files} onSelect={setSelectedFile} selectedId={selectedFile?.id} />
          </Card>
        </div>
        <div className="lg:col-span-2">
          {selectedFile ? (
            <FileViewer file={selectedFile} projectId={projectId} />
          ) : (
            <Card className="flex items-center justify-center h-64 text-muted-foreground">
              <p>Select a file to preview</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

function FileViewer({ file, projectId }: { file: ProjectFile; projectId: string }) {
  const [content, setContent] = useState<string | null>(null);
  useEffect(() => {
    filesService.getContent(projectId, file.id).then((f) => setContent((f as any).content));
  }, [file.id, projectId]);
  return (
    <Card className="h-full overflow-hidden p-0">
      <div className="flex items-center gap-2 px-4 py-2 border-b border-border text-sm font-mono text-muted-foreground">{file.filename}</div>
      <pre className="p-4 text-xs overflow-auto h-[calc(100%-40px)] text-foreground">{content ?? 'Loading...'}</pre>
    </Card>
  );
}
