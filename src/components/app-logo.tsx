import { cn } from '@/lib/utils';

export default function AppLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-foreground", className)}>
      <span className="text-xl font-bold">study with Usman</span>
    </div>
  );
}
