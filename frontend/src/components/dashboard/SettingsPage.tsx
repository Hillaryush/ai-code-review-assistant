'use client';
import { useState, useEffect } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { aiService } from '@/services/ai.service';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import type { AiProvider } from '@/types';
import toast from 'react-hot-toast';

const DEFAULT_PROVIDERS = [
  { name: 'OpenAI', baseUrl: 'https://api.openai.com/v1', model: 'gpt-4o-mini' },
  { name: 'LM Studio', baseUrl: 'http://localhost:1234/v1', model: 'local-model' },
  { name: 'Ollama', baseUrl: 'http://localhost:11434/v1', model: 'llama3' },
];

export function SettingsPage() {
  const [providers, setProviders] = useState<AiProvider[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', baseUrl: '', apiKey: '', model: '' });

  useEffect(() => { aiService.getProviders().then(setProviders); }, []);

  const update = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const save = async () => {
    const p = await aiService.createProvider(form);
    setProviders((prev) => [...prev, p]);
    setModalOpen(false);
    toast.success('Provider added');
  };

  const remove = async (id: string) => {
    await aiService.deleteProvider(id);
    setProviders((prev) => prev.filter((p) => p.id !== id));
    toast.success('Provider removed');
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-bold">Settings</h1>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>AI Providers</CardTitle>
            <Button size="sm" onClick={() => setModalOpen(true)}><Plus size={14} /> Add Provider</Button>
          </div>
        </CardHeader>
        {providers.length === 0 && <p className="text-sm text-muted-foreground">No providers configured. Add one to run reviews.</p>}
        <div className="space-y-3 mt-2">
          {providers.map((p) => (
            <div key={p.id} className="flex items-center justify-between p-3 rounded-md border border-border">
              <div>
                <p className="font-medium text-sm">{p.name}</p>
                <p className="text-xs text-muted-foreground">{p.baseUrl} · {p.model}</p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => remove(p.id)}><Trash2 size={14} /></Button>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-border">
          <p className="text-xs text-muted-foreground mb-2">Quick presets</p>
          <div className="flex gap-2 flex-wrap">
            {DEFAULT_PROVIDERS.map((p) => (
              <button key={p.name} onClick={() => setForm({ name: p.name, baseUrl: p.baseUrl, apiKey: '', model: p.model })} className="text-xs px-2 py-1 rounded border border-border hover:bg-secondary transition-colors">
                {p.name}
              </button>
            ))}
          </div>
        </div>
      </Card>
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add AI Provider">
        <div className="space-y-3">
          <Input label="Name" value={form.name} onChange={update('name')} placeholder="My OpenAI" />
          <Input label="Base URL" value={form.baseUrl} onChange={update('baseUrl')} placeholder="https://api.openai.com/v1" />
          <Input label="API Key" value={form.apiKey} onChange={update('apiKey')} placeholder="sk-..." type="password" />
          <Input label="Model" value={form.model} onChange={update('model')} placeholder="gpt-4o-mini" />
          <Button className="w-full mt-2" onClick={save}>Save Provider</Button>
        </div>
      </Modal>
    </div>
  );
}
