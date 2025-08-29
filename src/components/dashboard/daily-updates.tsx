import Link from "next/link";
import { dailyUpdates } from "@/lib/data";
import { Bell, ChevronRight } from "lucide-react";

export interface Update {
    title: string;
    description: string;
    time: string;
}

interface DailyUpdatesProps {
    updates: Update[];
}

export default function DailyUpdates({ updates }: DailyUpdatesProps) {
  return (
    <div className="space-y-4">
      {updates.map((update, index) => (
        <div key={index} className="flex items-start gap-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/20 text-accent-foreground">
             <Bell className="h-5 w-5 text-accent" />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-sm">{update.title}</p>
            <p className="text-xs text-muted-foreground">{update.description}</p>
          </div>
          <div className="text-xs text-muted-foreground">{update.time}</div>
        </div>
      ))}
      <Link href="#" className="flex items-center text-sm font-medium text-primary hover:underline">
        View all notifications
        <ChevronRight className="ml-1 h-4 w-4" />
      </Link>
    </div>
  );
}
