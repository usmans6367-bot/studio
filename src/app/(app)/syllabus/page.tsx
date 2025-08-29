
"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { reetMainsSciMathsSyllabus, Subject } from "@/lib/data";

type SyllabusChoice = "REET MAINS SCI MATHS";

export default function SyllabusPage() {
  const [activeSyllabus, setActiveSyllabus] = useState<SyllabusChoice>("REET MAINS SCI MATHS");

  const syllabi: Record<SyllabusChoice, Subject[]> = {
    "REET MAINS SCI MATHS": [],
  };

  const currentSyllabus = syllabi[activeSyllabus];

  return (
    <div className="container mx-auto py-4">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Syllabus & Progress</h1>
        <p className="text-muted-foreground">Track your completion for each subject and chapter.</p>
      </div>

      <div className="flex space-x-2 mb-4">
        <Button
          onClick={() => setActiveSyllabus("REET MAINS SCI MATHS")}
          variant={activeSyllabus === "REET MAINS SCI MATHS" ? "default" : "outline"}
        >
          REET MAINS SCI MATHS
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <Accordion type="single" collapsible className="w-full">
            {currentSyllabus && currentSyllabus.length > 0 ? (
              currentSyllabus.map((subject, index) => (
                <AccordionItem value={`item-${index}`} key={subject.name}>
                  <AccordionTrigger className="px-6 py-4 text-lg font-semibold hover:no-underline">
                    {subject.name}
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-4">
                    <div className="space-y-4">
                      {subject.chapters.map((chapter) => (
                        <div key={chapter.name}>
                          <div className="flex justify-between items-center mb-1">
                            <p className="text-sm font-medium">{chapter.name}</p>
                            <p className="text-sm text-muted-foreground">{chapter.completed}%</p>
                          </div>
                          <Progress value={chapter.completed} aria-label={`${chapter.name} completion`} />
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))
            ) : (
                <div className="p-6 text-center text-muted-foreground">
                    No syllabus data available for the selected category.
                </div>
            )}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
