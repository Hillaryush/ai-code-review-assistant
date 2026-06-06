import { ChatPage } from '@/components/chat/ChatPage';
export default function ChatRoute({ params }: { params: { id: string } }) {
  return <ChatPage projectId={params.id} />;
}
