import { cn } from '@/lib/utils';
const severityClasses = { critical: 'bg-red-900 text-red-300', high: 'bg-orange-900 text-orange-300', medium: 'bg-yellow-900 text-yellow-300', low: 'bg-blue-900 text-blue-300' };
type Severity = keyof typeof severityClasses;
export function Badge({ children, severity, className }: { children: React.ReactNode; severity?: Severity; className?: string }) {
  return (
    <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium', severity ? severityClasses[severity] : 'bg-secondary text-muted-foreground', className)}>
      {children}
    </span>
  );
}
