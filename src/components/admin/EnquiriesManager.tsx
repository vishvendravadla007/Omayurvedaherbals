"use client";

import { useMemo, useState, useTransition } from "react";
import { Download, Info, Search } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/shadcn/badge";
import { Button } from "@/components/shadcn/button";
import { Card, CardContent } from "@/components/shadcn/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/shadcn/dialog";
import { Input } from "@/components/shadcn/input";
import { Label } from "@/components/shadcn/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/shadcn/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/shadcn/table";
import { Textarea } from "@/components/shadcn/textarea";
import { updateEnquiryAction } from "@/lib/actions/enquiries";
import type { EnquiryWithProduct } from "@/lib/data/admin";
import type { EnquiryStatus } from "@/types/database";

const STATUS_META: Record<
  string,
  { label: string; variant: "default" | "success" | "outline" | "destructive" | "gold" }
> = {
  new: { label: "New", variant: "gold" },
  contacted: { label: "Contacted", variant: "default" },
  order_confirmed: { label: "Order confirmed", variant: "success" },
  completed: { label: "Completed", variant: "success" },
  cancelled: { label: "Cancelled", variant: "destructive" },
  in_progress: { label: "Contacted", variant: "default" },
  resolved: { label: "Completed", variant: "success" },
  archived: { label: "Cancelled", variant: "outline" },
};

export function EnquiriesManager({
  enquiries,
  initialStatusFilter = "all",
}: {
  enquiries: EnquiryWithProduct[];
  initialStatusFilter?: string;
}) {
  const [isPending, startTransition] = useTransition();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState(initialStatusFilter);
  const [selected, setSelected] = useState<EnquiryWithProduct | null>(null);
  const [draftStatus, setDraftStatus] = useState<EnquiryStatus>("new");
  const [draftNotes, setDraftNotes] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enquiries.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        (item.phone ?? "").toLowerCase().includes(q) ||
        (item.email ?? "").toLowerCase().includes(q) ||
        (item.product?.name ?? "").toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q)
      );
    });
  }, [enquiries, search, statusFilter]);

  function openEnquiryModal(item: EnquiryWithProduct) {
    setSelected(item);
    setDraftStatus(item.status);
    setDraftNotes(item.admin_notes ?? "");
  }

  function handleSaveUpdate(event: React.FormEvent) {
    event.preventDefault();
    if (!selected) return;
    const id = selected.id;

    startTransition(async () => {
      const result = await updateEnquiryAction(id, {
        status: draftStatus,
        adminNotes: draftNotes,
      });

      if (!result.ok) {
        toast.error(result.error ?? "Could not update enquiry.");
        return;
      }

      toast.success("Enquiry updated");
      setSelected(null);
    });
  }

  const exportParams = new URLSearchParams();
  if (statusFilter !== "all") exportParams.set("status", statusFilter);
  if (search.trim()) exportParams.set("search", search.trim());
  const exportHref = `/api/admin/enquiries/export${
    exportParams.toString() ? `?${exportParams.toString()}` : ""
  }`;

  return (
    <div className="space-y-5">
      <div className="flex items-start gap-3 rounded-2xl border border-forest/15 bg-white px-4 py-3 text-xs leading-relaxed text-muted-foreground">
        <Info className="mt-0.5 size-4 shrink-0 text-forest" aria-hidden="true" />
        <p>
          Customer enquiries submitted via the website enquiry form are recorded
          here automatically. Direct chats started inside the WhatsApp app without
          submitting a website form are not automatically saved unless a WhatsApp
          Business API webhook is configured.
        </p>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-forest/10 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, phone, message…"
              className="pl-9"
              aria-label="Search enquiries"
            />
          </div>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="sm:w-48" aria-label="Filter by status">
              <SelectValue placeholder="All statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="new">New</SelectItem>
              <SelectItem value="contacted">Contacted</SelectItem>
              <SelectItem value="order_confirmed">Order confirmed</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button asChild variant="outline" size="sm">
          <a href={exportHref}>
            <Download className="size-4" aria-hidden="true" />
            Export CSV
          </a>
        </Button>
      </div>

      <Card className="border-forest/10 bg-white">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead className="hidden md:table-cell">Product</TableHead>
                <TableHead className="hidden lg:table-cell">Message</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden sm:table-cell">Date</TableHead>
                <TableHead className="text-right">Manage</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="py-10 text-center text-sm text-muted-foreground"
                  >
                    No enquiries match the selected filter.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((item) => {
                  const statusMeta = STATUS_META[item.status] ?? {
                    label: item.status,
                    variant: "outline" as const,
                  };
                  return (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium text-forest-deep">
                            {item.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {item.phone || item.email || "No contact info"}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="hidden text-sm text-muted-foreground md:table-cell">
                        {item.product?.name ?? "General enquiry"}
                      </TableCell>
                      <TableCell className="hidden max-w-xs truncate text-xs text-muted-foreground lg:table-cell">
                        {item.message}
                      </TableCell>
                      <TableCell>
                        <Badge variant={statusMeta.variant}>
                          {statusMeta.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="hidden text-xs text-muted-foreground sm:table-cell">
                        {new Date(item.created_at).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => openEnquiryModal(item)}
                        >
                          Open
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog
        open={Boolean(selected)}
        onOpenChange={(open) => !open && setSelected(null)}
      >
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Enquiry from {selected?.name}</DialogTitle>
            <DialogDescription>
              Received{" "}
              {selected
                ? new Date(selected.created_at).toLocaleString("en-IN")
                : ""}
            </DialogDescription>
          </DialogHeader>

          {selected ? (
            <form onSubmit={handleSaveUpdate} className="space-y-4">
              <div className="space-y-2 rounded-xl border border-border bg-[#FAF8F1] p-3.5 text-sm">
                <p>
                  <span className="font-semibold text-forest-deep">Phone:</span>{" "}
                  {selected.phone || "—"}
                </p>
                <p>
                  <span className="font-semibold text-forest-deep">Email:</span>{" "}
                  {selected.email || "—"}
                </p>
                <p>
                  <span className="font-semibold text-forest-deep">Product:</span>{" "}
                  {selected.product?.name || "General enquiry"}
                </p>
                <p className="whitespace-pre-wrap pt-1 text-forest-deep">
                  {selected.message}
                </p>
              </div>

              <div className="space-y-1.5">
                <Label>Enquiry Status</Label>
                <Select
                  value={draftStatus}
                  onValueChange={(val) => setDraftStatus(val as EnquiryStatus)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">New</SelectItem>
                    <SelectItem value="contacted">Contacted</SelectItem>
                    <SelectItem value="order_confirmed">
                      Order confirmed
                    </SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="enq-notes">Internal Admin Notes</Label>
                <Textarea
                  id="enq-notes"
                  rows={3}
                  value={draftNotes}
                  onChange={(e) => setDraftNotes(e.target.value)}
                  placeholder="Private follow-up notes (never visible to customers)"
                />
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setSelected(null)}
                >
                  Close
                </Button>
                <Button type="submit" disabled={isPending}>
                  {isPending ? "Saving…" : "Save Update"}
                </Button>
              </DialogFooter>
            </form>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
