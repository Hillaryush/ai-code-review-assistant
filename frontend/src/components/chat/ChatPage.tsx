'use client';
import { useState, useEffect, useRef } from 'react';
import { Send } from 'lucide-react';
import { chatService } from '@/services/chat.service';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import type { Message, ChatSession } from '@/types';

export function ChatPage({ projectId }: { projectId: string }) {
  const [session, setSession] = useState<ChatSession | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatService.getSessions(projectId).then(async (sessions) => {
      let s = sessions[0];
      if (!s) s = await chatService.createSession(projectId);
      setSession(s);
      const msgs = await chatService.getMessages(projectId, s.id);
      setMessages(msgs);
    });
  }, [projectId]);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = async () => {
    if (!input.trim() || !session) return;
    const text = input;
    setInput('');
    setMessages((prev) => [...prev, { id: Date.now().toString(), role: 'user', content: text, createdAt: new Date().toISOString() }]);
    setSending(true);
    try {
      const reply = await chatService.sendMessage(projectId, session.id, text);
      setMessages((prev) => [...prev, reply]);
    } finally { setSending(false); }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <h1 className="text-2xl font-bold mb-4">Chat with Code</h1>
      <Card className="flex-1 flex flex-col overflow-hidden p-0">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <div className="text-center text-muted-foreground mt-8">
              <p className="text-lg">Ask anything about your code</p>
              <p className="text-sm mt-1">Try: "Explain how authentication works" or "Which file handles database connections?"</p>
            </div>
          )}
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75%] rounded-xl px-4 py-2 text-sm ${m.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground'}`}>
                <pre className="whitespace-pre-wrap font-sans">{m.content}</pre>
              </div>
            </div>
          ))}
          {sending && (
            <div className="flex justify-start">
              <div className="bg-secondary rounded-xl px-4 py-2">
                <span className="inline-flex gap-1">{[0,1,2].map((i) => <span key={i} className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: `${i*0.15}s` }} />)}</span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
        <div className="border-t border-border p-3 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
            placeholder="Ask about your code…"
            className="flex-1 rounded-md border border-border bg-secondary px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <Button onClick={send} loading={sending} size="sm"><Send size={14} /></Button>
        </div>
      </Card>
    </div>
  );
}
