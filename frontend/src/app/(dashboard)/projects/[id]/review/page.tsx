import { ReviewPage } from '@/components/review/ReviewPage';
export default function ReviewRoute({ params }: { params: { id: string } }) {
  return <ReviewPage projectId={params.id} />;
}
