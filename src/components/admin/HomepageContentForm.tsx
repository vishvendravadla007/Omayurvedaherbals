"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";

import { ImageUploadButton } from "@/components/admin/ImageUploadButton";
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
import { Switch } from "@/components/shadcn/switch";
import { Textarea } from "@/components/shadcn/textarea";
import { saveHomepageContentAction } from "@/lib/actions/content";
import type { HomepageCmsContent, ProductWithRelations } from "@/lib/data/admin";
import { homepageContentSchema } from "@/lib/validations/content";

export function HomepageContentForm({
  initialContent,
  products,
  cloudinaryReady,
}: {
  initialContent: HomepageCmsContent;
  products: ProductWithRelations[];
  cloudinaryReady: boolean;
}) {
  const [isPending, startTransition] = useTransition();
  const [content, setContent] = useState<HomepageCmsContent>(initialContent);

  function toggleFeaturedProduct(id: string) {
    setContent((prev) => ({
      ...prev,
      featuredProductIds: prev.featuredProductIds.includes(id)
        ? prev.featuredProductIds.filter((item) => item !== id)
        : [...prev.featuredProductIds, id],
    }));
  }

  function handleSave(event: React.FormEvent) {
    event.preventDefault();
    const parsed = homepageContentSchema.safeParse(content);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Check homepage fields.");
      return;
    }

    startTransition(async () => {
      const result = await saveHomepageContentAction(parsed.data);
      if (!result.ok) {
        toast.error(result.error ?? "Failed to save homepage content.");
        return;
      }
      toast.success("Homepage content published to website");
    });
  }

  const visibilityToggles: Array<{
    key: keyof Pick<
      HomepageCmsContent,
      | "showOffers"
      | "showCategories"
      | "showFeatured"
      | "showBrandIntro"
      | "showContact"
    >;
    label: string;
    description: string;
  }> = [
    {
      key: "showOffers",
      label: "Active Offers & Promotional Banner",
      description: "Automatically shows active non-expired offers above or below hero",
    },
    {
      key: "showCategories",
      label: "Browse by Category Strip",
      description: "Shows published product format cards",
    },
    {
      key: "showFeatured",
      label: "Featured Products Showcase",
      description: "Shows curated featured formulations grid",
    },
    {
      key: "showBrandIntro",
      label: "About OM AYURVEDA HERBALS Section",
      description: "Displays brand introduction and Nizamabad origin",
    },
    {
      key: "showContact",
      label: "Order & WhatsApp Contact Section",
      description: "Displays phone, WhatsApp, and contact CTA block",
    },
  ];

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex justify-end">
        <Button type="submit" disabled={isPending}>
          {isPending ? "Publishing…" : "Save & Publish Homepage"}
        </Button>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.95fr]">
        <div className="space-y-6">
          <Card className="border-forest/10 bg-white">
            <CardHeader>
              <CardTitle className="text-lg">Hero Section</CardTitle>
              <CardDescription>
                Headline, supporting copy, and main visual displayed at the top of
                the homepage.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="home-eyebrow">Eyebrow Label</Label>
                <Input
                  id="home-eyebrow"
                  required
                  value={content.eyebrow}
                  onChange={(e) =>
                    setContent((prev) => ({ ...prev, eyebrow: e.target.value }))
                  }
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="home-headline">Main Headline</Label>
                <Input
                  id="home-headline"
                  required
                  value={content.headline}
                  onChange={(e) =>
                    setContent((prev) => ({ ...prev, headline: e.target.value }))
                  }
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="home-support">Supporting Description</Label>
                <Textarea
                  id="home-support"
                  rows={3}
                  required
                  value={content.supportingDescription}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      supportingDescription: e.target.value,
                    }))
                  }
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="home-hero-img">Hero Product Image</Label>
                  <ImageUploadButton
                    scope="brand"
                    slug="hero"
                    label="Upload Hero Image"
                    disabled={!cloudinaryReady || isPending}
                    onUploaded={(media) =>
                      setContent((prev) => ({
                        ...prev,
                        heroImageUrl: media.secureUrl,
                      }))
                    }
                  />
                </div>
                <Input
                  id="home-hero-img"
                  required
                  value={content.heroImageUrl}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      heroImageUrl: e.target.value,
                    }))
                  }
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="home-hero-alt">Hero Image Alt Text</Label>
                <Input
                  id="home-hero-alt"
                  required
                  value={content.heroImageAlt}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      heroImageAlt: e.target.value,
                    }))
                  }
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border-forest/10 bg-white">
            <CardHeader>
              <CardTitle className="text-lg">
                Brand Introduction & Promotional Banner
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="home-intro-eyebrow">Brand Intro Eyebrow</Label>
                <Input
                  id="home-intro-eyebrow"
                  value={content.brandIntroEyebrow}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      brandIntroEyebrow: e.target.value,
                    }))
                  }
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="home-intro-title">Brand Intro Heading</Label>
                <Input
                  id="home-intro-title"
                  value={content.brandIntroTitle}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      brandIntroTitle: e.target.value,
                    }))
                  }
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="home-intro-body">Brand Introduction Copy</Label>
                <Textarea
                  id="home-intro-body"
                  rows={4}
                  value={content.brandIntroBody}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      brandIntroBody: e.target.value,
                    }))
                  }
                />
              </div>

              <div className="flex items-center justify-between rounded-xl border border-border px-3.5 py-2.5">
                <div>
                  <p className="text-sm font-medium text-forest-deep">
                    Show Announcement Banner
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Displays custom banner copy or active offer notice
                  </p>
                </div>
                <Switch
                  checked={content.promotionalBannerEnabled}
                  onCheckedChange={(checked) =>
                    setContent((prev) => ({
                      ...prev,
                      promotionalBannerEnabled: checked,
                    }))
                  }
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="home-banner-text">
                  Custom Announcement Banner Text (optional)
                </Label>
                <Input
                  id="home-banner-text"
                  value={content.promotionalBannerText}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      promotionalBannerText: e.target.value,
                    }))
                  }
                  placeholder="Leave blank to show active offers automatically"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-forest/10 bg-white">
            <CardHeader>
              <CardTitle className="text-lg">Section Visibility</CardTitle>
              <CardDescription>
                Control which sections are displayed on the public homepage.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {visibilityToggles.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between rounded-xl border border-border px-3.5 py-2.5"
                >
                  <div className="pr-3">
                    <p className="text-sm font-medium text-forest-deep">
                      {item.label}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  <Switch
                    checked={content[item.key]}
                    onCheckedChange={(checked) =>
                      setContent((prev) => ({ ...prev, [item.key]: checked }))
                    }
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-forest/10 bg-white">
            <CardHeader>
              <CardTitle className="text-lg">
                Pinned Featured Products (optional)
              </CardTitle>
              <CardDescription>
                Leave empty to use products toggled as “Featured” in the Products
                manager, or pin specific products below.
              </CardDescription>
            </CardHeader>
            <CardContent className="max-h-72 space-y-1.5 overflow-y-auto">
              {products
                .filter((p) => p.is_published)
                .map((product) => (
                  <label
                    key={product.id}
                    className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-1.5 text-sm hover:bg-secondary/60"
                  >
                    <span className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={content.featuredProductIds.includes(product.id)}
                        onChange={() => toggleFeaturedProduct(product.id)}
                        className="size-4 accent-[#355B43]"
                      />
                      <span className="font-medium text-forest-deep">
                        {product.name}
                      </span>
                    </span>
                    <span className="text-xs text-muted-foreground">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>
                  </label>
                ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </form>
  );
}
