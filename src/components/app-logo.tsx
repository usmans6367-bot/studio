import { cn } from '@/lib/utils';
import { BookOpenCheck } from 'lucide-react'; // Changed icon for force update

export default function AppLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-foreground", className)}>
      <BookOpenCheck className="h-8 w-8 text-primary" />
      <span className="text-xl font-bold">study with Usman</span>
    </div>
  );
}
