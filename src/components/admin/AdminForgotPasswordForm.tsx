"use client";

import { useState } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/shadcn/form";
import { Input } from "@/components/shadcn/input";
import { Button } from "@/components/shadcn/button";
import {
  forgotPasswordSchema,
  type ForgotPasswordInput,
} from "@/lib/validations/auth";

export function AdminForgotPasswordForm({
  configured,
}: {
  configured: boolean;
}) {
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const form = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(values: ForgotPasswordInput) {
    if (!configured) {
      setServerError(
        "Password recovery is unavailable until Supabase is configured.",
      );
      return;
    }

    setServerError(null);
    setSuccessMessage(null);

    try {
      const response = await fetch("/api/admin/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const payload = (await response.json()) as {
        error?: string;
        message?: string;
      };

      if (!response.ok) {
        setServerError(payload.error ?? "Unable to send reset link.");
        return;
      }

      setSuccessMessage(
        payload.message ??
          "If an administrator account exists for that email, a recovery link has been sent.",
      );
      form.reset();
    } catch {
      setServerError("Network error while requesting a password reset link.");
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-5"
        noValidate
      >
        {serverError ? (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-destructive/25 bg-destructive/[0.06] px-3.5 py-3 text-xs leading-relaxed text-destructive"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>{serverError}</span>
          </div>
        ) : null}

        {successMessage ? (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-xl border border-forest/20 bg-forest/[0.05] px-3.5 py-3 text-xs leading-relaxed text-forest-deep"
          >
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-forest" aria-hidden="true" />
            <span>{successMessage}</span>
          </div>
        ) : null}

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Administrator email</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="email"
                  autoComplete="email"
                  placeholder="admin@omayurvedaherbals.com"
                  disabled={isSubmitting}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={!configured || isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Sending link…
            </>
          ) : (
            "Send recovery link"
          )}
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          <Link
            href="/admin/login"
            className="font-semibold text-forest-deep underline-offset-4 hover:underline"
          >
            Back to administrator sign in
          </Link>
        </p>
      </form>
    </Form>
  );
}
