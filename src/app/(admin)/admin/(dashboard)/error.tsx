"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";

import { Button } from "@/components/shadcn/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/shadcn/card";

/**
 * Error boundary for the protected dashboard. It keeps the admin shell and
 * never renders the underlying error message, which could contain database or
 * session details.
 */
export default function AdminDashboardError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Card role="alert" className="mx-auto max-w-xl">
      <CardHeader>
        <span className="flex size-11 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <AlertTriangle className="size-5" aria-hidden="true" />
        </span>
        <CardTitle className="pt-3">Something interrupted the dashboard</CardTitle>
        <CardDescription>
          The request could not be completed. Your session has not been changed.
          Try again, or sign out and sign back in if the problem continues.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-3">
        <Button type="button" onClick={reset}>
          <RotateCcw className="size-4" aria-hidden="true" />
          Try again
        </Button>
      </CardContent>
    </Card>
  );
}
