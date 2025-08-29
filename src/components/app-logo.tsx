import Image from 'next/image';
import { cn } from '@/lib/utils';

export default function AppLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-foreground", className)}>
      <Image
        src="https://picsum.photos/40/40"
        alt="App Logo"
        width={40}
        height={40}
        className="rounded-full"
        data-ai-hint="man"
      />
      <span className="text-xl font-bold">study with Usman</span>
    </div>
  );
}
