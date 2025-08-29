import { GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AppLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-foreground", className)}>
      <GraduationCap className="h-6 w-6 text-primary" />
      <span className="text-xl font-bold">study with Usman</span>
    </div>
  );
}
