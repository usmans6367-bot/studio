
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LayoutGrid } from "lucide-react";

export default function QuizzesPage() {
  return (
    <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm">
      <div className="flex flex-col items-center gap-2 text-center">
        <LayoutGrid className="h-16 w-16 text-muted-foreground" />
        <h3 className="text-2xl font-bold tracking-tight">
          Quizzes Coming Soon
        </h3>
        <p className="text-sm text-muted-foreground">
          This section is under construction. Check back later for exciting quizzes!
        </p>
      </div>
    </div>
  );
}
