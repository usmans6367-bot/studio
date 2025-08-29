
import Link from "next/link";
import { ArrowRight, BookOpen, FileText, LayoutGrid } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const actions = [
  {
    icon: BookOpen,
    title: "Syllabus",
    description: "Track your progress and plan your studies.",
    href: "/syllabus",
  },
  {
    icon: LayoutGrid,
    title: "Quizzes",
    description: "Test your knowledge with daily quizzes.",
    href: "/quizzes",
  },
  {
    icon: FileText,
    title: "Notes",
    description: "Access curated notes and video lectures.",
    href: "/notes",
  },
];

export default function QuickActions() {
  return (
    <>
      {actions.map((action) => (
        <Card key={action.title}>
          <CardHeader className="pb-4">
            <div className="flex items-start justify-between">
              <action.icon className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="pt-2">{action.title}</CardTitle>
            <CardDescription>{action.description}</CardDescription>
          </CardHeader>
          <CardFooter>
            <Button asChild variant="outline" size="sm">
              <Link href={action.href}>
                Go to {action.title} <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
      ))}
    </>
  );
}
