
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface CountdownTimerProps {
  targetDate: string;
  className?: string;
}

export default function CountdownTimer({ targetDate, className }: CountdownTimerProps) {
  const calculateTimeLeft = () => {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft = {
      days: 0,
      hours: 0,
      minutes: 0,
    };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0 });

  useEffect(() => {
    // Set initial time left on client-side to avoid hydration mismatch
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 60000); // update every minute

    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetDate]);

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  return (
    <Card className={cn("w-full", className)}>
      <CardContent className="p-4 flex justify-center items-center">
        <div className="text-center">
          <p className="text-sm font-medium text-muted-foreground">Time Left in Exam</p>
          <div className="text-2xl font-bold tracking-tighter">
            <span>{timeLeft.days}</span>
            <span className="text-primary">:</span>
            <span>{formatNumber(timeLeft.hours)}</span>
            <span className="text-primary">:</span>
            <span>{formatNumber(timeLeft.minutes)}</span>
          </div>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <span>DAYS</span>
            <span>HOURS</span>
            <span>MINUTES</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
