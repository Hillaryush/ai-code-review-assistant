'use client';
import { useMemo } from 'react';
import { Folder, File, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { File as ProjectFile } from '@/types';

function buildTree(files: ProjectFile[]) {
  const tree: Record<string, any> = {};
  for (const file of files) {
    const parts = file.filename.replace(/\\/g, '/').split('/');
    let node = tree;
    for (let i = 0; i < parts.length - 1; i++) {
      node[parts[i]] = node[parts[i]] || {};
      node = node[parts[i]];
    }
    node[parts[parts.length - 1]] = file;
  }
  return tree;
}

function TreeNode({ name, node, depth, onSelect, selectedId }: any) {
  const isFile = node?.id !== undefined;
  if (isFile) {
    return (
      <button onClick={() => onSelect(node)} className={cn('w-full flex items-center gap-2 px-2 py-1 rounded text-sm hover:bg-secondary transition-colors text-left', selectedId === node.id && 'bg-primary/20 text-primary')}>
        <File size={12} className="flex-shrink-0" />
        <span className="truncate">{name}</span>
      </button>
    );
  }
  return (
    <div>
      <div className="flex items-center gap-2 px-2 py-1 text-sm text-muted-foreground">
        <Folder size={12} className="flex-shrink-0 text-yellow-500" />
        <span>{name}</span>
      </div>
      <div className="ml-3 border-l border-border pl-2">
        {Object.entries(node).map(([k, v]) => <TreeNode key={k} name={k} node={v} depth={depth + 1} onSelect={onSelect} selectedId={selectedId} />)}
      </div>
    </div>
  );
}

export function CodeExplorer({ files, onSelect, selectedId }: { files: ProjectFile[]; onSelect: (f: ProjectFile) => void; selectedId?: string }) {
  const tree = useMemo(() => buildTree(files), [files]);
  if (files.length === 0) return <p className="text-sm text-muted-foreground px-2">No files uploaded yet</p>;
  return (
    <div className="space-y-0.5">
      {Object.entries(tree).map(([k, v]) => <TreeNode key={k} name={k} node={v} depth={0} onSelect={onSelect} selectedId={selectedId} />)}
    </div>
  );
}
