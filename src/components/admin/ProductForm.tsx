"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Plus, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";

import {
  ImageUploadButton,
  type UploadedMedia,
} from "@/components/admin/ImageUploadButton";
import { Badge } from "@/components/shadcn/badge";
import { Button } from "@/components/shadcn/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/shadcn/card";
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
import { Textarea } from "@/components/shadcn/textarea";
import { saveProductAction } from "@/lib/actions/products";
import type { CategoryWithCount, ProductWithRelations } from "@/lib/data/admin";
import { productFormSchema, toSlug } from "@/lib/validations/product";

type ImageDraft = {
  cloudinaryPublicId: string;
  secureUrl: string;
  altText: string;
  width?: number;
  height?: number;
  isPrimary: boolean;
};

type SpecDraft = {
  label: string;
  value: string;
};

function extractInitialSpecs(raw: unknown): SpecDraft[] {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return [];
  return Object.entries(raw as Record<string, unknown>)
    .filter(([, value]) => typeof value === "string" || typeof value === "number")
    .map(([label, value]) => ({ label, value: String(value) }));
}

export function ProductForm({
  product,
  categories,
  cloudinaryReady,
}: {
  product: ProductWithRelations | null;
  categories: CategoryWithCount[];
  cloudinaryReady: boolean;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [slugEdited, setSlugEdited] = useState(Boolean(product));
  const [formError, setFormError] = useState<string | null>(null);

  const [name, setName] = useState(product?.name ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [categoryId, setCategoryId] = useState(product?.category_id ?? "");
  const [shortDescription, setShortDescription] = useState(
    product?.short_description ?? "",
  );
  const [description, setDescription] = useState(product?.description ?? "");
  const [price, setPrice] = useState(product ? String(product.price) : "");
  const [discountedPrice, setDiscountedPrice] = useState(
    product?.discounted_price !== null && product?.discounted_price !== undefined
      ? String(product.discounted_price)
      : "",
  );
  const [primaryImageUrl, setPrimaryImageUrl] = useState(
    product?.primary_image_url ?? "",
  );
  const [images, setImages] = useState<ImageDraft[]>(
    (product?.images ?? []).map((img) => ({
      cloudinaryPublicId: img.cloudinary_public_id,
      secureUrl: img.secure_url,
      altText: img.alt_text,
      width: img.width ?? undefined,
      height: img.height ?? undefined,
      isPrimary: img.is_primary,
    })),
  );
  const [ingredients, setIngredients] = useState<string[]>(
    product?.ingredients ?? [],
  );
  const [newIngredient, setNewIngredient] = useState("");
  const [specifications, setSpecifications] = useState<SpecDraft[]>(
    extractInitialSpecs(product?.specifications),
  );
  const [usageInstructions, setUsageInstructions] = useState(
    product?.usage_instructions ?? "",
  );
  const [netQuantity, setNetQuantity] = useState(product?.net_quantity ?? "");
  const [manufacturerInformation, setManufacturerInformation] = useState(
    product?.manufacturer_information ?? "",
  );
  const [availability, setAvailability] = useState<
    "in_stock" | "out_of_stock" | "preorder"
  >(product?.availability ?? "in_stock");
  const [sortOrder, setSortOrder] = useState(
    product ? String(product.sort_order) : "0",
  );
  const [isFeatured, setIsFeatured] = useState(product?.is_featured ?? false);
  const [isPublished, setIsPublished] = useState(product?.is_published ?? true);
  const [seoTitle, setSeoTitle] = useState(product?.seo_title ?? "");
  const [seoDescription, setSeoDescription] = useState(
    product?.seo_description ?? "",
  );

  function handleUploadedImage(media: UploadedMedia) {
    setImages((prev) => {
      const hasPrimary = prev.some((img) => img.isPrimary);
      return [
        ...prev,
        {
          cloudinaryPublicId: media.publicId,
          secureUrl: media.secureUrl,
          altText: `${name || "OM AYURVEDA HERBALS"} product photograph`,
          width: media.width,
          height: media.height,
          isPrimary: !hasPrimary,
        },
      ];
    });
  }

  function handleRemoveImage(publicId: string) {
    setImages((prev) => {
      const filtered = prev.filter((img) => img.cloudinaryPublicId !== publicId);
      if (filtered.length > 0 && !filtered.some((img) => img.isPrimary)) {
        filtered[0] = { ...filtered[0], isPrimary: true };
      }
      return filtered;
    });
  }

  function handleSetPrimary(publicId: string) {
    setImages((prev) =>
      prev.map((img) => ({
        ...img,
        isPrimary: img.cloudinaryPublicId === publicId,
      })),
    );
  }

  function handleAddIngredient() {
    const clean = newIngredient.trim();
    if (!clean) return;
    setIngredients((prev) => [...prev, clean]);
    setNewIngredient("");
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setFormError(null);

    const parsedPrice = Number(price);
    const parsedDiscount =
      discountedPrice.trim() === "" ? null : Number(discountedPrice);

    const candidate = {
      name,
      slug,
      categoryId,
      shortDescription,
      description,
      price: Number.isFinite(parsedPrice) ? parsedPrice : -1,
      discountedPrice:
        parsedDiscount !== null && Number.isFinite(parsedDiscount)
          ? parsedDiscount
          : parsedDiscount === null
            ? null
            : -1,
      primaryImageUrl: primaryImageUrl.trim() || null,
      images: images.map((img, idx) => ({
        ...img,
        sortOrder: idx,
      })),
      ingredients: ingredients.map((i) => i.trim()).filter(Boolean),
      specifications: specifications.filter(
        (s) => s.label.trim() && s.value.trim(),
      ),
      usageInstructions,
      netQuantity,
      manufacturerInformation,
      availability,
      sortOrder: Math.max(0, Number.parseInt(sortOrder || "0", 10) || 0),
      isFeatured,
      isPublished,
      seoTitle,
      seoDescription,
    };

    const validated = productFormSchema.safeParse(candidate);
    if (!validated.success) {
      const msg =
        validated.error.issues[0]?.message ?? "Check the product fields.";
      setFormError(msg);
      toast.error(msg);
      return;
    }

    startTransition(async () => {
      const result = await saveProductAction(product?.id ?? null, validated.data);
      if (!result.ok) {
        setFormError(result.error ?? "Failed to save product.");
        toast.error(result.error ?? "Failed to save product.");
        return;
      }

      toast.success(product ? "Product updated" : "Product created");
      router.push("/admin/products");
      router.refresh();
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button asChild type="button" variant="ghost" size="sm">
          <Link href="/admin/products">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to products
          </Link>
        </Button>

        <div className="flex items-center gap-3">
          <Button type="submit" disabled={isPending}>
            {isPending ? "Saving…" : product ? "Save Product Changes" : "Create Product"}
          </Button>
        </div>
      </div>

      {formError ? (
        <div
          role="alert"
          className="rounded-xl border border-destructive/25 bg-destructive/5 px-4 py-3 text-sm text-destructive"
        >
          {formError}
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
        <div className="space-y-6">
          <Card className="border-forest/10 bg-white">
            <CardHeader>
              <CardTitle className="text-lg">Basic Details</CardTitle>
              <CardDescription>
                Product title, category, pricing, and descriptions displayed on the storefront.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="prod-name">Product Name</Label>
                  <Input
                    id="prod-name"
                    required
                    value={name}
                    onChange={(e) => {
                      const nextName = e.target.value;
                      setName(nextName);
                      if (!slugEdited) {
                        setSlug(toSlug(nextName));
                      }
                    }}
                    placeholder="Ashwagandha Capsules"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="prod-slug">URL Slug</Label>
                  <Input
                    id="prod-slug"
                    required
                    value={slug}
                    onChange={(e) => {
                      setSlugEdited(true);
                      setSlug(e.target.value);
                    }}
                    placeholder="ashwagandha-capsules"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <Label htmlFor="prod-price">Regular Price (INR ₹)</Label>
                  <Input
                    id="prod-price"
                    type="number"
                    min="0"
                    step="0.01"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="399"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="prod-discount">Discounted Price (optional)</Label>
                  <Input
                    id="prod-discount"
                    type="number"
                    min="1"
                    step="0.01"
                    value={discountedPrice}
                    onChange={(e) => setDiscountedPrice(e.target.value)}
                    placeholder="Leave blank if none"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="prod-pack">Pack / Net Quantity</Label>
                  <Input
                    id="prod-pack"
                    value={netQuantity}
                    onChange={(e) => setNetQuantity(e.target.value)}
                    placeholder="100 ml Bottle"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="prod-short">Short Summary (product cards)</Label>
                <Textarea
                  id="prod-short"
                  rows={2}
                  required
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="Concise description matching the real packaging."
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="prod-desc">Full Description</Label>
                <Textarea
                  id="prod-desc"
                  rows={5}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Detailed verified description shown on the product detail page."
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border-forest/10 bg-white">
            <CardHeader className="flex flex-row items-center justify-between gap-4">
              <div>
                <CardTitle className="text-lg">Product Photographs</CardTitle>
                <CardDescription>
                  Upload up to 8 real packaging photos via Cloudinary, or keep a
                  local verified packshot path.
                </CardDescription>
              </div>
              <ImageUploadButton
                scope="products"
                slug={slug || "draft"}
                label="Upload Photo"
                disabled={!cloudinaryReady || images.length >= 8 || isPending}
                onUploaded={handleUploadedImage}
              />
            </CardHeader>
            <CardContent className="space-y-4">
              {!cloudinaryReady ? (
                <p className="rounded-lg border border-border bg-[#FAF8F1] px-3 py-2 text-xs text-muted-foreground">
                  Cloudinary credentials are not configured yet. Uploaded URLs or
                  verified local image paths can still be stored below.
                </p>
              ) : null}

              <div className="space-y-1.5">
                <Label htmlFor="prod-fallback-img">
                  Fallback / Primary Image Path or URL
                </Label>
                <Input
                  id="prod-fallback-img"
                  value={primaryImageUrl}
                  onChange={(e) => setPrimaryImageUrl(e.target.value)}
                  placeholder="/images/products/ashwagandha-capsules.webp"
                />
              </div>

              {images.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {images.map((img) => (
                    <div
                      key={img.cloudinaryPublicId}
                      className="space-y-2.5 rounded-xl border border-border p-3"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#FAF8F1]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={img.secureUrl}
                          alt={img.altText}
                          className="size-full object-contain p-2"
                        />
                        {img.isPrimary ? (
                          <Badge className="absolute left-2 top-2">Primary</Badge>
                        ) : null}
                      </div>

                      <Input
                        value={img.altText}
                        onChange={(e) => {
                          const alt = e.target.value;
                          setImages((prev) =>
                            prev.map((candidate) =>
                              candidate.cloudinaryPublicId ===
                              img.cloudinaryPublicId
                                ? { ...candidate, altText: alt }
                                : candidate,
                            ),
                          );
                        }}
                        placeholder="Image alt text for accessibility"
                      />

                      <div className="flex items-center justify-between gap-2">
                        <Button
                          type="button"
                          variant={img.isPrimary ? "secondary" : "outline"}
                          size="sm"
                          onClick={() =>
                            handleSetPrimary(img.cloudinaryPublicId)
                          }
                          disabled={img.isPrimary}
                        >
                          <Star className="size-3.5" aria-hidden="true" />
                          {img.isPrimary ? "Primary photo" : "Set primary"}
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            handleRemoveImage(img.cloudinaryPublicId)
                          }
                          className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 className="size-4" aria-hidden="true" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
            </CardContent>
          </Card>

          <Card className="border-forest/10 bg-white">
            <CardHeader>
              <CardTitle className="text-lg">
                Verified Ingredients, Specifications & Usage
              </CardTitle>
              <CardDescription>
                Only enter details verified from the product label or packaging.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-2">
                <Label>Verified Ingredients (optional)</Label>
                <div className="flex gap-2">
                  <Input
                    value={newIngredient}
                    onChange={(e) => setNewIngredient(e.target.value)}
                    placeholder="Add ingredient name"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddIngredient();
                      }
                    }}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleAddIngredient}
                  >
                    <Plus className="size-4" aria-hidden="true" />
                    Add
                  </Button>
                </div>
                {ingredients.length > 0 ? (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {ingredients.map((item, idx) => (
                      <Badge
                        key={`${item}-${idx}`}
                        variant="outline"
                        className="gap-1.5 py-1 pr-1.5"
                      >
                        {item}
                        <button
                          type="button"
                          onClick={() =>
                            setIngredients((prev) =>
                              prev.filter((_, i) => i !== idx),
                            )
                          }
                          className="rounded-full px-1 text-muted-foreground hover:text-destructive"
                          aria-label={`Remove ${item}`}
                        >
                          ×
                        </button>
                      </Badge>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Label Specifications (optional)</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setSpecifications((prev) => [
                        ...prev,
                        { label: "", value: "" },
                      ])
                    }
                  >
                    <Plus className="size-3.5" aria-hidden="true" />
                    Add Row
                  </Button>
                </div>

                {specifications.map((spec, idx) => (
                  <div key={idx} className="grid grid-cols-[1fr_1fr_auto] gap-2">
                    <Input
                      value={spec.label}
                      onChange={(e) =>
                        setSpecifications((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, label: e.target.value } : item,
                          ),
                        )
                      }
                      placeholder="Label (e.g. Format)"
                    />
                    <Input
                      value={spec.value}
                      onChange={(e) =>
                        setSpecifications((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, value: e.target.value } : item,
                          ),
                        )
                      }
                      placeholder="Value (e.g. Capsules)"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        setSpecifications((prev) =>
                          prev.filter((_, i) => i !== idx),
                        )
                      }
                      aria-label="Remove specification"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="prod-usage">Usage Instructions (optional)</Label>
                <Textarea
                  id="prod-usage"
                  rows={3}
                  value={usageInstructions}
                  onChange={(e) => setUsageInstructions(e.target.value)}
                  placeholder="Enter only verified label usage instructions"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="prod-mfg">
                  Manufacturer / Marketer Info (optional)
                </Label>
                <Input
                  id="prod-mfg"
                  value={manufacturerInformation}
                  onChange={(e) => setManufacturerInformation(e.target.value)}
                  placeholder="OM AYURVEDA HERBALS"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-forest/10 bg-white">
            <CardHeader>
              <CardTitle className="text-lg">Visibility & Merchandising</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label>Category</Label>
                <Select
                  value={categoryId || "none"}
                  onValueChange={(val) => setCategoryId(val === "none" ? "" : val)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choose category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Uncategorized</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label>Availability Status</Label>
                <Select
                  value={availability}
                  onValueChange={(val) =>
                    setAvailability(
                      val as "in_stock" | "out_of_stock" | "preorder",
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="in_stock">In stock</SelectItem>
                    <SelectItem value="out_of_stock">Out of stock</SelectItem>
                    <SelectItem value="preorder">Pre-order</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="prod-order">Display Sort Order</Label>
                <Input
                  id="prod-order"
                  type="number"
                  min={0}
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                />
              </div>

              <div className="flex items-center justify-between rounded-xl border border-border px-3.5 py-2.5">
                <div>
                  <p className="text-sm font-medium text-forest-deep">
                    Published
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Visible in storefront and open for enquiries
                  </p>
                </div>
                <Switch checked={isPublished} onCheckedChange={setIsPublished} />
              </div>

              <div className="flex items-center justify-between rounded-xl border border-border px-3.5 py-2.5">
                <div>
                  <p className="text-sm font-medium text-forest-deep">
                    Featured on homepage
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Highlighted in the Popular Formulations showcase
                  </p>
                </div>
                <Switch checked={isFeatured} onCheckedChange={setIsFeatured} />
              </div>
            </CardContent>
          </Card>

          <Card className="border-forest/10 bg-white">
            <CardHeader>
              <CardTitle className="text-lg">Search Engine Metadata</CardTitle>
              <CardDescription>Optional custom title and meta summary.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="prod-seo-title">SEO Title (max 70 chars)</Label>
                <Input
                  id="prod-seo-title"
                  maxLength={70}
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value)}
                  placeholder="Optional custom page title"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="prod-seo-desc">
                  SEO Description (max 180 chars)
                </Label>
                <Textarea
                  id="prod-seo-desc"
                  maxLength={180}
                  rows={3}
                  value={seoDescription}
                  onChange={(e) => setSeoDescription(e.target.value)}
                  placeholder="Concise search snippet"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </form>
  );
}
