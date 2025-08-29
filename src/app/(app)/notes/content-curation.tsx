
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { contentFilters } from "@/lib/data";
import { getRelevantContent } from "./actions";

const formSchema = z.object({
  blogPostUrl: z.string().url({ message: "Please enter a valid URL." }),
  curriculum: z.string().min(2, { message: "Curriculum topic is required." }),
  subject: z.string().optional(),
  difficulty: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function ContentCuration() {
  const [isLoading, setIsLoading] = useState(false);
  const [curatedContent, setCuratedContent] = useState<string[]>([]);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      blogPostUrl: "",
      curriculum: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setCuratedContent([]);
    try {
      const result = await getRelevantContent(values);
      if (result.error) {
        toast({
          variant: "destructive",
          title: "Error",
          description: result.error,
        });
        setCuratedContent([]);
      } else {
        setCuratedContent(result.content || []);
        if (!result.content || result.content.length === 0) {
            toast({
                title: "No Content Found",
                description: "We couldn't find any relevant content for that topic in the URL.",
            });
        }
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "An unexpected error occurred.",
        description: "Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  }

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
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="blogPostUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Blog Post URL</FormLabel>
                  <FormControl>
                    <Input placeholder="https://example.com/blog/..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="curriculum"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Curriculum Topic</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Data Structures" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isLoading ? "Curating..." : "Find Content"}
          </Button>
        </form>
      </Form>

      {isLoading && (
         <div className="mt-8 text-center">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary"/>
            <p className="mt-2 text-muted-foreground">Analyzing content...</p>
         </div>
      )}

      {curatedContent.length > 0 && (
        <div className="mt-8">
            <h3 className="text-xl font-bold mb-4">Relevant Snippets</h3>
            <div className="space-y-4">
                {curatedContent.map((content, index) => (
                    <Card key={index} className="bg-muted/50">
                        <CardContent className="p-4">
                            <blockquote className="border-l-4 border-primary pl-4 text-sm">
                                {content}
                            </blockquote>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
      )}
    </div>
  );
}
