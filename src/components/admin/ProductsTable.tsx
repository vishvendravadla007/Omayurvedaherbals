"use client";

import { useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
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
import {
  deleteProductAction,
  toggleProductFlagAction,
} from "@/lib/actions/products";
import type { CategoryWithCount, ProductWithRelations } from "@/lib/data/admin";

function formatInr(amount: number) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

export function ProductsTable({
  products,
  categories,
  initialStatusFilter = "all",
}: {
  products: ProductWithRelations[];
  categories: CategoryWithCount[];
  initialStatusFilter?: string;
}) {
  const [isPending, startTransition] = useTransition();
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState(initialStatusFilter);
  const [deleteTarget, setDeleteTarget] = useState<ProductWithRelations | null>(
    null,
  );

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((product) => {
      if (categoryFilter !== "all" && product.category_id !== categoryFilter) {
        return false;
      }
      if (statusFilter === "published" && !product.is_published) return false;
      if (statusFilter === "draft" && product.is_published) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.slug.toLowerCase().includes(q) ||
        (product.category?.name ?? "").toLowerCase().includes(q)
      );
    });
  }, [products, search, categoryFilter, statusFilter]);

  function handleFlagToggle(
    product: ProductWithRelations,
    field: "is_published" | "is_featured",
    value: boolean,
  ) {
    startTransition(async () => {
      const result = await toggleProductFlagAction(product.id, field, value);
      if (!result.ok) {
        toast.error(result.error ?? "Update failed.");
        return;
      }
      toast.success(
        field === "is_published"
          ? value
            ? "Product published"
            : "Product hidden from storefront"
          : value
            ? "Marked as featured"
            : "Removed from featured",
      );
    });
  }

  function handleDelete() {
    if (!deleteTarget) return;
    const id = deleteTarget.id;
    startTransition(async () => {
      const result = await deleteProductAction(id);
      if (!result.ok) {
        toast.error(result.error ?? "Failed to delete product.");
        return;
      }
      toast.success("Product deleted");
      setDeleteTarget(null);
    });
  }

  return (
    <div className="space-y-5">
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
              placeholder="Search products…"
              className="pl-9"
              aria-label="Search products"
            />
          </div>

          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="sm:w-44" aria-label="Filter by category">
              <SelectValue placeholder="All categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.id}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="sm:w-40" aria-label="Filter by status">
              <SelectValue placeholder="All statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="published">Published</SelectItem>
              <SelectItem value="draft">Draft / Hidden</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button asChild size="sm">
          <Link href="/admin/products/new">
            <Plus className="size-4" aria-hidden="true" />
            Add Product
          </Link>
        </Button>
      </div>

      <Card className="border-forest/10 bg-white">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead className="hidden md:table-cell">Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead className="hidden sm:table-cell">Stock</TableHead>
                <TableHead>Featured</TableHead>
                <TableHead>Published</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="py-10 text-center text-sm text-muted-foreground"
                  >
                    No products match the current filters.
                  </TableCell>
                </TableRow>
              ) : (
                filteredProducts.map((product) => {
                  const thumb =
                    product.images[0]?.secure_url || product.primary_image_url;

                  return (
                    <TableRow key={product.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-[#FAF8F1]">
                            {thumb ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={thumb}
                                alt={product.name}
                                className="size-full object-contain p-1"
                              />
                            ) : (
                              <span className="text-[0.625rem] text-muted-foreground">
                                No img
                              </span>
                            )}
                          </div>
                          <div className="min-w-0">
                            <Link
                              href={`/admin/products/${product.id}/edit`}
                              className="block truncate font-medium text-forest-deep hover:underline"
                            >
                              {product.name}
                            </Link>
                            <p className="truncate font-mono text-xs text-muted-foreground">
                              /{product.slug}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="hidden text-sm text-muted-foreground md:table-cell">
                        {product.category?.name ?? "Uncategorized"}
                      </TableCell>
                      <TableCell>
                        <div className="text-sm font-semibold tabular-nums text-forest-deep">
                          {formatInr(product.price)}
                        </div>
                        {product.discounted_price ? (
                          <div className="text-xs text-gold-dark tabular-nums">
                            Sale: {formatInr(product.discounted_price)}
                          </div>
                        ) : null}
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        <Badge
                          variant={
                            product.availability === "in_stock"
                              ? "success"
                              : product.availability === "out_of_stock"
                                ? "destructive"
                                : "outline"
                          }
                        >
                          {product.availability === "in_stock"
                            ? "In stock"
                            : product.availability === "out_of_stock"
                              ? "Out of stock"
                              : "Pre-order"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Switch
                          checked={product.is_featured}
                          disabled={isPending}
                          onCheckedChange={(val) =>
                            handleFlagToggle(product, "is_featured", val)
                          }
                          aria-label={`Feature ${product.name}`}
                        />
                      </TableCell>
                      <TableCell>
                        <Switch
                          checked={product.is_published}
                          disabled={isPending}
                          onCheckedChange={(val) =>
                            handleFlagToggle(product, "is_published", val)
                          }
                          aria-label={`Publish ${product.name}`}
                        />
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="inline-flex items-center gap-1">
                          <Button asChild variant="ghost" size="sm">
                            <Link
                              href={`/admin/products/${product.id}/edit`}
                              aria-label={`Edit ${product.name}`}
                            >
                              <Pencil className="size-4" aria-hidden="true" />
                            </Link>
                          </Button>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => setDeleteTarget(product)}
                            aria-label={`Delete ${product.name}`}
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

      <Dialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete product “{deleteTarget?.name}”?</DialogTitle>
            <DialogDescription>
              This permanently removes the product and any uploaded product images.
              Customers will no longer see it on the website.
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
              onClick={handleDelete}
            >
              {isPending ? "Deleting…" : "Delete Product"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
