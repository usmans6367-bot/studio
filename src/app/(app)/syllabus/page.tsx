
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
import { Button } from "@/components/ui/button";
import { syllabus, reetMainsSciMathsSyllabus, Subject } from "@/lib/data";

type SyllabusType = "general" | "reet";

export default function SyllabusPage() {
  const [activeSyllabus, setActiveSyllabus] = useState<SyllabusType>("general");

  const syllabuses: { [key in SyllabusType]: Subject[] } = {
    general: syllabus,
    reet: reetMainsSciMathsSyllabus,
  };

  const currentSyllabus = syllabuses[activeSyllabus];

  return (
    <div className="container mx-auto py-4">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Syllabus & Progress</h1>
        <p className="text-muted-foreground">Track your completion for each subject and chapter.</p>
      </div>

      <div className="flex gap-2 mb-4">
        <Button 
          variant={activeSyllabus === 'general' ? 'default' : 'outline'}
          onClick={() => setActiveSyllabus('general')}
        >
          General Syllabus
        </Button>
        <Button 
          variant={activeSyllabus === 'reet' ? 'default' : 'outline'}
          onClick={() => setActiveSyllabus('reet')}
        >
          REET Mains SCI Maths
        </Button>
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
