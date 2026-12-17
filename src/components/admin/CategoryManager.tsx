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
  deleteCategoryAction,
  saveCategoryAction,
  toggleCategoryPublishedAction,
} from "@/lib/actions/categories";
import type { CategoryWithCount } from "@/lib/data/admin";
import { toSlug } from "@/lib/validations/product";

type FormState = {
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  sortOrder: number;
  isPublished: boolean;
};

const emptyForm: FormState = {
  name: "",
  slug: "",
  description: "",
  imageUrl: "",
  sortOrder: 0,
  isPublished: true,
};

export function CategoryManager({
  categories,
  cloudinaryReady,
}: {
  categories: CategoryWithCount[];
  cloudinaryReady: boolean;
}) {
  const [isPending, startTransition] = useTransition();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [slugLocked, setSlugLocked] = useState(false);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState<CategoryWithCount | null>(
    null,
  );

  function openCreateDialog() {
    setEditingId(null);
    setSlugLocked(false);
    setForm({
      ...emptyForm,
      sortOrder: (categories.length + 1) * 10,
    });
    setDialogOpen(true);
  }

  function openEditDialog(category: CategoryWithCount) {
    setEditingId(category.id);
    setSlugLocked(true);
    setForm({
      name: category.name,
      slug: category.slug,
      description: category.description ?? "",
      imageUrl: category.image_url ?? "",
      sortOrder: category.sort_order,
      isPublished: category.is_published,
    });
    setDialogOpen(true);
  }

  function handleSave(event: React.FormEvent) {
    event.preventDefault();
    startTransition(async () => {
      const result = await saveCategoryAction(editingId, {
        name: form.name,
        slug: form.slug,
        description: form.description,
        imageUrl: form.imageUrl || null,
        sortOrder: Number(form.sortOrder) || 0,
        isPublished: form.isPublished,
      });

      if (!result.ok) {
        toast.error(result.error ?? "Could not save category.");
        return;
      }

      toast.success(editingId ? "Category updated" : "Category created");
      setDialogOpen(false);
    });
  }

  function handleTogglePublish(category: CategoryWithCount, nextValue: boolean) {
    startTransition(async () => {
      const result = await toggleCategoryPublishedAction(category.id, nextValue);
      if (!result.ok) {
        toast.error(result.error ?? "Failed to update category status.");
        return;
      }
      toast.success(nextValue ? "Category published" : "Category hidden");
    });
  }

  function handleConfirmDelete() {
    if (!deleteTarget) return;
    const id = deleteTarget.id;
    startTransition(async () => {
      const result = await deleteCategoryAction(id);
      if (!result.ok) {
        toast.error(result.error ?? "Could not delete category.");
        return;
      }
      toast.success("Category deleted");
      setDeleteTarget(null);
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          {categories.length} {categories.length === 1 ? "category" : "categories"} configured.
        </p>
        <Button onClick={openCreateDialog} size="sm">
          <Plus className="size-4" aria-hidden="true" />
          Add Category
        </Button>
      </div>

      <Card className="border-forest/10 bg-white">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Category</TableHead>
                <TableHead className="hidden md:table-cell">Slug</TableHead>
                <TableHead>Products</TableHead>
                <TableHead className="hidden sm:table-cell">Order</TableHead>
                <TableHead>Published</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categories.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="py-10 text-center text-sm text-muted-foreground">
                    No categories added yet. Create your first product category to get started.
                  </TableCell>
                </TableRow>
              ) : (
                categories.map((category) => (
                  <TableRow key={category.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium text-forest-deep">{category.name}</p>
                        {category.description ? (
                          <p className="line-clamp-1 text-xs text-muted-foreground">
                            {category.description}
                          </p>
                        ) : null}
                      </div>
                    </TableCell>
                    <TableCell className="hidden font-mono text-xs text-muted-foreground md:table-cell">
                      {category.slug}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{category.productCount}</Badge>
                    </TableCell>
                    <TableCell className="hidden tabular-nums text-xs text-muted-foreground sm:table-cell">
                      {category.sort_order}
                    </TableCell>
                    <TableCell>
                      <Switch
                        checked={category.is_published}
                        disabled={isPending}
                        onCheckedChange={(val) =>
                          handleTogglePublish(category, val)
                        }
                        aria-label={`Publish ${category.name}`}
                      />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="inline-flex items-center gap-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => openEditDialog(category)}
                          aria-label={`Edit ${category.name}`}
                        >
                          <Pencil className="size-4" aria-hidden="true" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setDeleteTarget(category)}
                          aria-label={`Delete ${category.name}`}
                          className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 className="size-4" aria-hidden="true" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Edit Category" : "New Product Category"}
            </DialogTitle>
            <DialogDescription>
              Published categories appear in storefront filters and navigation.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="cat-name">Category Name</Label>
              <Input
                id="cat-name"
                required
                value={form.name}
                onChange={(e) => {
                  const name = e.target.value;
                  setForm((prev) => ({
                    ...prev,
                    name,
                    slug: slugLocked ? prev.slug : toSlug(name),
                  }));
                }}
                placeholder="e.g. Capsules"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="cat-slug">URL Slug</Label>
                <Input
                  id="cat-slug"
                  required
                  value={form.slug}
                  onChange={(e) => {
                    setSlugLocked(true);
                    setForm((prev) => ({ ...prev, slug: e.target.value }));
                  }}
                  placeholder="capsules"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="cat-order">Display Order</Label>
                <Input
                  id="cat-order"
                  type="number"
                  min={0}
                  value={form.sortOrder}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      sortOrder: Number(e.target.value) || 0,
                    }))
                  }
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="cat-desc">Description</Label>
              <Textarea
                id="cat-desc"
                rows={3}
                value={form.description}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, description: e.target.value }))
                }
                placeholder="Short category summary shown in filters"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="cat-img">Category Image (optional)</Label>
                <ImageUploadButton
                  scope="brand"
                  slug={form.slug || "category"}
                  label="Upload photo"
                  disabled={!cloudinaryReady || isPending}
                  onUploaded={(media) =>
                    setForm((prev) => ({ ...prev, imageUrl: media.secureUrl }))
                  }
                />
              </div>
              <Input
                id="cat-img"
                value={form.imageUrl}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, imageUrl: e.target.value }))
                }
                placeholder="/images/products/ashwagandha/packshot.webp"
              />
            </div>

            <div className="flex items-center justify-between rounded-xl border border-border px-3.5 py-2.5">
              <div>
                <p className="text-sm font-medium text-forest-deep">
                  Published on storefront
                </p>
                <p className="text-xs text-muted-foreground">
                  Show this category filter to customers
                </p>
              </div>
              <Switch
                checked={form.isPublished}
                onCheckedChange={(checked) =>
                  setForm((prev) => ({ ...prev, isPublished: checked }))
                }
              />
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
                {isPending ? "Saving…" : editingId ? "Save Changes" : "Create Category"}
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
            <DialogTitle>Delete category “{deleteTarget?.name}”?</DialogTitle>
            <DialogDescription>
              {deleteTarget && deleteTarget.productCount > 0
                ? `${deleteTarget.productCount} linked product(s) will remain in the database without an assigned category.`
                : "This category will be permanently removed from the database."}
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
              {isPending ? "Deleting…" : "Delete Category"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
