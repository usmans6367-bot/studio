import { cn } from '@/lib/utils';
import Image from 'next/image';

export default function AppLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-foreground", className)}>
      <Image 
        src="https://picsum.photos/40/40" 
        alt="study with Usman logo" 
        width={40} 
        height={40} 
        className="rounded-md"
        data-ai-hint="logo"
      />
      <span className="text-xl font-bold">study with Usman</span>
    </div>
  );
}
