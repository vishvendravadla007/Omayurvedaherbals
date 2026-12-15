"use client";

import { useState, useTransition } from "react";
import { Plus, Trash2 } from "lucide-react";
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
import { Textarea } from "@/components/shadcn/textarea";
import { saveBusinessSettingsAction } from "@/lib/actions/settings";
import type { AdminBusinessSettings, SocialLinkItem } from "@/lib/data/admin";
import { businessSettingsSchema } from "@/lib/validations/settings";

export function BusinessSettingsForm({
  initialSettings,
  cloudinaryReady,
}: {
  initialSettings: AdminBusinessSettings;
  cloudinaryReady: boolean;
}) {
  const [isPending, startTransition] = useTransition();
  const [businessName, setBusinessName] = useState(
    initialSettings.business_name,
  );
  const [logoUrl, setLogoUrl] = useState(initialSettings.logo_url);
  const [logoPublicId, setLogoPublicId] = useState(
    initialSettings.logo_public_id ?? "",
  );
  const [phone, setPhone] = useState(initialSettings.phone);
  const [email, setEmail] = useState(initialSettings.email);
  const [address, setAddress] = useState(initialSettings.address);
  const [whatsappNumber, setWhatsappNumber] = useState(
    initialSettings.whatsapp_number,
  );
  const [websiteUrl, setWebsiteUrl] = useState(initialSettings.website_url);
  const [socialLinks, setSocialLinks] = useState<SocialLinkItem[]>(
    initialSettings.social_links,
  );

  function handleSave(event: React.FormEvent) {
    event.preventDefault();

    const parsed = businessSettingsSchema.safeParse({
      businessName,
      logoUrl,
      logoPublicId: logoPublicId.trim() || null,
      phone,
      email,
      address,
      whatsappNumber,
      websiteUrl,
      socialLinks: socialLinks.filter((s) => s.label.trim() && s.href.trim()),
    });

    if (!parsed.success) {
      toast.error(
        parsed.error.issues[0]?.message ?? "Check business settings fields.",
      );
      return;
    }

    startTransition(async () => {
      const result = await saveBusinessSettingsAction(parsed.data);
      if (!result.ok) {
        toast.error(result.error ?? "Failed to update business settings.");
        return;
      }
      toast.success("Business settings saved and synced across website");
    });
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex justify-end">
        <Button type="submit" disabled={isPending}>
          {isPending ? "Saving…" : "Save Business Information"}
        </Button>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.25fr_0.95fr]">
        <Card className="border-forest/10 bg-white">
          <CardHeader>
            <CardTitle className="text-lg">Contact & Address Details</CardTitle>
            <CardDescription>
              Displayed automatically in the storefront header, footer, WhatsApp
              order links, and Contact Us page.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="biz-name">Business Name</Label>
              <Input
                id="biz-name"
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="biz-phone">Phone Number</Label>
                <Input
                  id="biz-phone"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="biz-whatsapp">
                  WhatsApp Number (international digits, no +)
                </Label>
                <Input
                  id="biz-whatsapp"
                  required
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  placeholder="919848878029"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="biz-email">Email Address</Label>
                <Input
                  id="biz-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="biz-url">Website URL</Label>
                <Input
                  id="biz-url"
                  type="url"
                  required
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="biz-address">Complete Business Address</Label>
              <Textarea
                id="biz-address"
                rows={3}
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-forest/10 bg-white">
            <CardHeader className="flex flex-row items-center justify-between gap-4">
              <div>
                <CardTitle className="text-lg">Brand Logo</CardTitle>
                <CardDescription>
                  Displayed in website navigation and footer.
                </CardDescription>
              </div>
              <ImageUploadButton
                scope="brand"
                slug="logo"
                label="Upload Logo"
                disabled={!cloudinaryReady || isPending}
                onUploaded={(media) => {
                  setLogoUrl(media.secureUrl);
                  setLogoPublicId(media.publicId);
                }}
              />
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex h-24 items-center justify-center rounded-xl border border-border bg-[#FAF8F1] p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={logoUrl}
                  alt={businessName}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="biz-logo">Logo Path or URL</Label>
                <Input
                  id="biz-logo"
                  required
                  value={logoUrl}
                  onChange={(e) => setLogoUrl(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border-forest/10 bg-white">
            <CardHeader className="flex flex-row items-center justify-between gap-4">
              <div>
                <CardTitle className="text-lg">Verified Social Links</CardTitle>
                <CardDescription>
                  Optional links displayed in footer only when added.
                </CardDescription>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  setSocialLinks((prev) => [...prev, { label: "", href: "" }])
                }
              >
                <Plus className="size-3.5" aria-hidden="true" />
                Add Link
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {socialLinks.length === 0 ? (
                <p className="text-xs text-muted-foreground">
                  No social links added.
                </p>
              ) : (
                socialLinks.map((item, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-[0.8fr_1.4fr_auto] gap-2"
                  >
                    <Input
                      value={item.label}
                      onChange={(e) =>
                        setSocialLinks((prev) =>
                          prev.map((row, i) =>
                            i === idx ? { ...row, label: e.target.value } : row,
                          ),
                        )
                      }
                      placeholder="Instagram"
                    />
                    <Input
                      value={item.href}
                      onChange={(e) =>
                        setSocialLinks((prev) =>
                          prev.map((row, i) =>
                            i === idx ? { ...row, href: e.target.value } : row,
                          ),
                        )
                      }
                      placeholder="https://..."
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        setSocialLinks((prev) =>
                          prev.filter((_, i) => i !== idx),
                        )
                      }
                      aria-label="Remove social link"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </form>
  );
}
