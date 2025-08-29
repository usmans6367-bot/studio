import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import QuickActions from "@/components/dashboard/quick-actions";
import ProgressOverview from "@/components/dashboard/progress-overview";
import DailyUpdates from "@/components/dashboard/daily-updates";

// In a real application, you would fetch the user's name from your authentication state.
const user = {
  fullName: "Usman",
};

export default function DashboardPage() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome, {user.fullName}!
          </h1>
          <p className="text-muted-foreground">
            Here&apos;s a snapshot of your learning journey today.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <QuickActions />
        </div>
        <div className="grid gap-6 lg:grid-cols-5">
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>Progress Overview</CardTitle>
              <CardDescription>
                Your syllabus completion across subjects.
              </CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
              <ProgressOverview />
            </CardContent>
          </Card>
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Daily Updates</CardTitle>
              <CardDescription>
                Latest quizzes, notes, and announcements.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DailyUpdates />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
