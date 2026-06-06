'use client';
import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileArchive } from 'lucide-react';
import { filesService } from '@/services/files.service';
import { Card } from '@/components/ui/Card';
import type { File as ProjectFile } from '@/types';
import toast from 'react-hot-toast';

export function FileUploader({ projectId, onUpload }: { projectId: string; onUpload: (files: ProjectFile[]) => void }) {
  const [uploading, setUploading] = useState(false);

  const onDrop = useCallback(async (accepted: File[]) => {
    setUploading(true);
    try {
      const zip = accepted.find((f) => f.name.endsWith('.zip'));
      let result;
      if (zip) { result = await filesService.uploadZip(projectId, zip); }
      else {
        const list = new DataTransfer();
        accepted.forEach((f) => list.items.add(f));
        result = await filesService.uploadFiles(projectId, list.files);
      }
      onUpload(Array.isArray(result) ? result : [result]);
      toast.success(`Uploaded ${Array.isArray(result) ? result.length : 1} file(s)`);
    } catch { toast.error('Upload failed'); }
    finally { setUploading(false); }
  }, [projectId, onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  return (
    <div {...getRootProps()}>
      <input {...getInputProps()} />
      <Card className={`cursor-pointer border-dashed text-center transition-colors ${isDragActive ? 'border-primary bg-primary/5' : 'hover:border-primary/50'}`}>
        {uploading ? (
          <div className="flex flex-col items-center gap-2 py-2">
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            <p className="text-sm text-muted-foreground">Uploading...</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 py-2">
            {isDragActive ? <FileArchive size={20} className="text-primary" /> : <Upload size={20} className="text-muted-foreground" />}
            <p className="text-sm text-muted-foreground">{isDragActive ? 'Drop files here' : 'Drop files or ZIP here, or click to browse'}</p>
          </div>
        )}
      </Card>
    </div>
  );
}
