
"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { contentFilters } from "@/lib/data";

export default function ContentCuration() {

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Select>
            <SelectTrigger>
                <SelectValue placeholder="Filter by Subject" />
            </SelectTrigger>
            <SelectContent>
                {contentFilters.subjects.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
            </SelectContent>
        </Select>
        <Select>
            <SelectTrigger>
                <SelectValue placeholder="Filter by Topic" />
            </SelectTrigger>
            <SelectContent>
                {/* Dynamic topics would go here */}
            </SelectContent>
        </Select>
        <Select>
            <SelectTrigger>
                <SelectValue placeholder="Filter by Difficulty" />
            </SelectTrigger>
            <SelectContent>
                {contentFilters.difficulty.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
            </SelectContent>
        </Select>
      </div>
      <Separator className="my-6" />
        <div className="text-center py-8">
            <p className="text-muted-foreground">The AI Content Curation feature is currently unavailable.</p>
            <p className="text-sm text-muted-foreground">Please browse the content library below.</p>
        </div>
    </div>
  );
}
