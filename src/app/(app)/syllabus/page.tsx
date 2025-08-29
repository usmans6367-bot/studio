
"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { reetMainsSciMathsSyllabus, Subject } from "@/lib/data";

export default function SyllabusPage() {
  const currentSyllabus: Subject[] = reetMainsSciMathsSyllabus;

  return (
    <div className="container mx-auto py-4">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Syllabus & Progress</h1>
        <p className="text-muted-foreground">Track your completion for each subject and chapter.</p>
      </div>

      <Card>
        <CardContent className="p-0">
          <Accordion type="single" collapsible className="w-full">
            {currentSyllabus && currentSyllabus.map((subject, index) => (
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
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
