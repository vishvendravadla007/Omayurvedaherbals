"use client";

import { useState, useTransition } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { ImageUploadButton } from "@/components/admin/ImageUploadButton";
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
import { Switch } from "@/components/shadcn/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/shadcn/table";
import { Textarea } from "@/components/shadcn/textarea";
import {
  deleteOfferAction,
  saveOfferAction,
  toggleOfferActiveAction,
} from "@/lib/actions/offers";
import type { OfferWithProducts, ProductWithRelations } from "@/lib/data/admin";
import {
  offerFormSchema,
  validateOfferAgainstProducts,
} from "@/lib/validations/offer";
import { toSlug } from "@/lib/validations/product";

function toDateTimeLocalValue(iso?: string | null): string {
  const d = iso ? new Date(iso) : new Date();
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours(),
  )}:${pad(d.getMinutes())}`;
}

function getOfferStatusLabel(offer: OfferWithProducts): {
  label: string;
  variant: "success" | "outline" | "destructive";
} {
  if (!offer.is_active) {
    return { label: "Inactive", variant: "outline" };
  }
  const now = new Date();
  const starts = new Date(offer.starts_at);
  if (starts > now) {
    return { label: "Scheduled", variant: "outline" };
  }
  if (offer.ends_at && new Date(offer.ends_at) <= now) {
    return { label: "Expired", variant: "destructive" };
  }
  return { label: "Active", variant: "success" };
}

export function OffersManager({
  offers,
  products,
  cloudinaryReady,
}: {
  offers: OfferWithProducts[];
  products: ProductWithRelations[];
  cloudinaryReady: boolean;
}) {
  const [isPending, startTransition] = useTransition();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [slugLocked, setSlugLocked] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<OfferWithProducts | null>(
    null,
  );

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [pricingMode, setPricingMode] = useState<
    "none" | "percentage" | "promo_price"
  >("percentage");
  const [discountPercentage, setDiscountPercentage] = useState("");
  const [promoPrice, setPromoPrice] = useState("");
  const [bannerUrl, setBannerUrl] = useState("");
  const [bannerPublicId, setBannerPublicId] = useState("");
  const [startsAt, setStartsAt] = useState("");
  const [endsAt, setEndsAt] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>([]);

  function openCreateDialog() {
    setEditingId(null);
    setSlugLocked(false);
    setTitle("");
    setSlug("");
    setDescription("");
    setPricingMode("percentage");
    setDiscountPercentage("10");
    setPromoPrice("");
    setBannerUrl("");
    setBannerPublicId("");
    setStartsAt(toDateTimeLocalValue());
    setEndsAt("");
    setIsActive(true);
    setSelectedProductIds([]);
    setDialogOpen(true);
  }

  function openEditDialog(offer: OfferWithProducts) {
    setEditingId(offer.id);
    setSlugLocked(true);
    setTitle(offer.title);
    setSlug(offer.slug);
    setDescription(offer.description);
    if (offer.discount_percentage !== null) {
      setPricingMode("percentage");
      setDiscountPercentage(String(offer.discount_percentage));
      setPromoPrice("");
    } else if (offer.promo_price !== null) {
      setPricingMode("promo_price");
      setPromoPrice(String(offer.promo_price));
      setDiscountPercentage("");
    } else {
      setPricingMode("none");
      setDiscountPercentage("");
      setPromoPrice("");
    }
    setBannerUrl(offer.banner_url ?? "");
    setBannerPublicId(offer.banner_public_id ?? "");
    setStartsAt(toDateTimeLocalValue(offer.starts_at));
    setEndsAt(offer.ends_at ? toDateTimeLocalValue(offer.ends_at) : "");
    setIsActive(offer.is_active);
    setSelectedProductIds(offer.products.map((p) => p.product_id));
    setDialogOpen(true);
  }

  function toggleProductSelection(productId: string) {
    setSelectedProductIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  }

  function handleSave(event: React.FormEvent) {
    event.preventDefault();

    const parsed = offerFormSchema.safeParse({
      title,
      slug,
      description,
      pricingMode,
      discountPercentage:
        pricingMode === "percentage" && discountPercentage.trim()
          ? Number(discountPercentage)
          : null,
      promoPrice:
        pricingMode === "promo_price" && promoPrice.trim()
          ? Number(promoPrice)
          : null,
      bannerUrl: bannerUrl.trim() || null,
      bannerPublicId: bannerPublicId.trim() || null,
      startsAt,
      endsAt: endsAt.trim() || null,
      isActive,
      productIds: selectedProductIds,
    });

    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Check offer fields.");
      return;
    }

    const pickedProducts = products
      .filter((p) => parsed.data.productIds.includes(p.id))
      .map((p) => ({ id: p.id, name: p.name, price: p.price }));

    const priceErr = validateOfferAgainstProducts(
      {
        pricingMode: parsed.data.pricingMode,
        promoPrice: parsed.data.promoPrice,
        discountPercentage: parsed.data.discountPercentage,
      },
      pickedProducts,
    );
    if (priceErr) {
      toast.error(priceErr);
      return;
    }

    startTransition(async () => {
      const result = await saveOfferAction(editingId, parsed.data);
      if (!result.ok) {
        toast.error(result.error ?? "Failed to save offer.");
        return;
      }
      toast.success(editingId ? "Offer updated" : "Offer created");
      setDialogOpen(false);
    });
  }

  function handleToggleActive(offer: OfferWithProducts, nextVal: boolean) {
    startTransition(async () => {
      const result = await toggleOfferActiveAction(offer.id, nextVal);
      if (!result.ok) {
        toast.error(result.error ?? "Update failed.");
        return;
      }
      toast.success(nextVal ? "Offer activated" : "Offer deactivated");
    });
  }

  function handleConfirmDelete() {
    if (!deleteTarget) return;
    const id = deleteTarget.id;
    startTransition(async () => {
      const result = await deleteOfferAction(id);
      if (!result.ok) {
        toast.error(result.error ?? "Failed to delete offer.");
        return;
      }
      toast.success("Offer deleted");
      setDeleteTarget(null);
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          Expired promotions stop showing on the storefront automatically.
        </p>
        <Button onClick={openCreateDialog} size="sm">
          <Plus className="size-4" aria-hidden="true" />
          Create Offer
        </Button>
      </div>

      <Card className="border-forest/10 bg-white">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Offer</TableHead>
                <TableHead>Discount / Price</TableHead>
                <TableHead className="hidden md:table-cell">Products</TableHead>
                <TableHead className="hidden lg:table-cell">Schedule</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Active</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {offers.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="py-10 text-center text-sm text-muted-foreground"
                  >
                    No promotional offers created yet.
                  </TableCell>
                </TableRow>
              ) : (
                offers.map((offer) => {
                  const status = getOfferStatusLabel(offer);
                  return (
                    <TableRow key={offer.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium text-forest-deep">
                            {offer.title}
                          </p>
                          {offer.description ? (
                            <p className="line-clamp-1 text-xs text-muted-foreground">
                              {offer.description}
                            </p>
                          ) : null}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm font-medium text-forest-deep">
                        {offer.discount_percentage !== null
                          ? `${offer.discount_percentage}% Off`
                          : offer.promo_price !== null
                            ? `₹${offer.promo_price.toLocaleString("en-IN")}`
                            : "Banner / Info"}
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        <Badge variant="outline">
                          {offer.products.length} product
                          {offer.products.length === 1 ? "" : "s"}
                        </Badge>
                      </TableCell>
                      <TableCell className="hidden text-xs text-muted-foreground lg:table-cell">
                        <div>
                          From {new Date(offer.starts_at).toLocaleDateString("en-IN")}
                        </div>
                        <div>
                          {offer.ends_at
                            ? `Until ${new Date(offer.ends_at).toLocaleDateString("en-IN")}`
                            : "No expiry date"}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={status.variant}>{status.label}</Badge>
                      </TableCell>
                      <TableCell>
                        <Switch
                          checked={offer.is_active}
                          disabled={isPending}
                          onCheckedChange={(val) => handleToggleActive(offer, val)}
                          aria-label={`Toggle ${offer.title}`}
                        />
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="inline-flex items-center gap-1">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => openEditDialog(offer)}
                            aria-label={`Edit ${offer.title}`}
                          >
                            <Pencil className="size-4" aria-hidden="true" />
                          </Button>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => setDeleteTarget(offer)}
                            aria-label={`Delete ${offer.title}`}
                            className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                          >
                            <Trash2 className="size-4" aria-hidden="true" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Edit Offer" : "Create Promotional Offer"}
            </DialogTitle>
            <DialogDescription>
              Configure percentage discounts or promotional prices validated against
              regular product pricing.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="offer-title">Offer Title</Label>
                <Input
                  id="offer-title"
                  required
                  value={title}
                  onChange={(e) => {
                    const nextTitle = e.target.value;
                    setTitle(nextTitle);
                    if (!slugLocked) setSlug(toSlug(nextTitle));
                  }}
                  placeholder="Monsoon Wellness Offer"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="offer-slug">Slug</Label>
                <Input
                  id="offer-slug"
                  required
                  value={slug}
                  onChange={(e) => {
                    setSlugLocked(true);
                    setSlug(e.target.value);
                  }}
                  placeholder="monsoon-wellness-offer"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="offer-desc">Offer Description</Label>
              <Textarea
                id="offer-desc"
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Customer-facing offer details displayed on promotional banners."
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Offer Pricing Type</Label>
                <Select
                  value={pricingMode}
                  onValueChange={(val) =>
                    setPricingMode(val as "none" | "percentage" | "promo_price")
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="percentage">
                      Percentage Discount (%)
                    </SelectItem>
                    <SelectItem value="promo_price">
                      Fixed Promotional Price (₹)
                    </SelectItem>
                    <SelectItem value="none">Banner Announcement Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {pricingMode === "percentage" ? (
                <div className="space-y-1.5">
                  <Label htmlFor="offer-pct">Discount Percentage (1–90%)</Label>
                  <Input
                    id="offer-pct"
                    type="number"
                    min="1"
                    max="90"
                    step="0.5"
                    required
                    value={discountPercentage}
                    onChange={(e) => setDiscountPercentage(e.target.value)}
                    placeholder="10"
                  />
                </div>
              ) : pricingMode === "promo_price" ? (
                <div className="space-y-1.5">
                  <Label htmlFor="offer-promo">Promotional Price (INR ₹)</Label>
                  <Input
                    id="offer-promo"
                    type="number"
                    min="1"
                    step="0.01"
                    required
                    value={promoPrice}
                    onChange={(e) => setPromoPrice(e.target.value)}
                    placeholder="Must be below regular price"
                  />
                </div>
              ) : null}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="offer-start">Start Date & Time</Label>
                <Input
                  id="offer-start"
                  type="datetime-local"
                  required
                  value={startsAt}
                  onChange={(e) => setStartsAt(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="offer-end">Expiry Date & Time (optional)</Label>
                <Input
                  id="offer-end"
                  type="datetime-local"
                  value={endsAt}
                  onChange={(e) => setEndsAt(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="offer-banner">Promotional Banner (optional)</Label>
                <ImageUploadButton
                  scope="offers"
                  slug={slug || "banner"}
                  label="Upload banner"
                  disabled={!cloudinaryReady || isPending}
                  onUploaded={(media) => {
                    setBannerUrl(media.secureUrl);
                    setBannerPublicId(media.publicId);
                  }}
                />
              </div>
              <Input
                id="offer-banner"
                value={bannerUrl}
                onChange={(e) => setBannerUrl(e.target.value)}
                placeholder="https://res.cloudinary.com/... or leave blank"
              />
            </div>

            <div className="space-y-2">
              <Label>
                Included Products ({selectedProductIds.length} selected)
              </Label>
              <div className="max-h-48 space-y-1.5 overflow-y-auto rounded-xl border border-border p-3">
                {products.map((product) => {
                  const checked = selectedProductIds.includes(product.id);
                  return (
                    <label
                      key={product.id}
                      className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-1.5 text-sm hover:bg-secondary/60"
                    >
                      <span className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleProductSelection(product.id)}
                          className="size-4 accent-[#355B43]"
                        />
                        <span className="font-medium text-forest-deep">
                          {product.name}
                        </span>
                      </span>
                      <span className="text-xs tabular-nums text-muted-foreground">
                        ₹{product.price.toLocaleString("en-IN")}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-border px-3.5 py-2.5">
              <div>
                <p className="text-sm font-medium text-forest-deep">
                  Offer Active
                </p>
                <p className="text-xs text-muted-foreground">
                  Inactive or expired offers stay hidden on the storefront
                </p>
              </div>
              <Switch checked={isActive} onCheckedChange={setIsActive} />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending ? "Saving…" : editingId ? "Save Changes" : "Create Offer"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete offer “{deleteTarget?.title}”?</DialogTitle>
            <DialogDescription>
              This removes the offer and restores regular product pricing across the
              customer website immediately.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setDeleteTarget(null)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              disabled={isPending}
              onClick={handleConfirmDelete}
            >
              {isPending ? "Deleting…" : "Delete Offer"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
