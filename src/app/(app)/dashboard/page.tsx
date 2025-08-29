
"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import QuickActions from "@/components/dashboard/quick-actions";
import ProgressOverview from "@/components/dashboard/progress-overview";
import DailyUpdates, { Update } from "@/components/dashboard/daily-updates";
import { dailyUpdates as initialUpdates } from "@/lib/data";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { PlusCircle } from "lucide-react";

// In a real application, you would fetch the user's name from your authentication state.
const user = {
  fullName: "Usman",
};

export default function DashboardPage() {
  const [updates, setUpdates] = useState<Update[]>(initialUpdates);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newUpdate, setNewUpdate] = useState({ title: '', description: '' });

  const handleSendNotification = () => {
    if (newUpdate.title && newUpdate.description) {
      const notification: Update = {
        ...newUpdate,
        time: "Just now",
      };
      setUpdates([notification, ...updates]);
      setNewUpdate({ title: '', description: '' });
      setIsDialogOpen(false);
    }
  };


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
              <div className="flex items-center justify-between">
                <div>
                    <CardTitle>Daily Updates</CardTitle>
                    <CardDescription>
                        Latest quizzes, notes, and announcements.
                    </CardDescription>
                </div>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" variant="outline">
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Send
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Send a New Notification</DialogTitle>
                      <DialogDescription>
                        This will appear in the daily updates for all users.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid w-full max-w-sm items-center gap-1.5">
                        <Label htmlFor="title">Title</Label>
                        <Input
                          id="title"
                          placeholder="e.g., New Quiz Available"
                          value={newUpdate.title}
                          onChange={(e) => setNewUpdate({...newUpdate, title: e.target.value})}
                        />
                      </div>
                       <div className="grid w-full gap-1.5">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                          id="description"
                          placeholder="Enter notification details..."
                          value={newUpdate.description}
                          onChange={(e) => setNewUpdate({...newUpdate, description: e.target.value})}
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button onClick={handleSendNotification}>Send Notification</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <DailyUpdates updates={updates} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
