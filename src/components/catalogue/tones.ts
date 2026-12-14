import type { CatalogueTone } from "@/content/catalogue";

/**
 * Shared surfaces for the supplied pack photography. Light tones use cream
 * captions; the forest tone lifts the same cut-outs onto a darker stage.
 */
export const catalogueTones: Record<
  CatalogueTone,
  {
    surface: string;
    ring: string;
    glow: string;
    shadow: string;
    captionBorder: string;
    captionText: string;
    bottomFade: string;
  }
> = {
  sage: {
    surface:
      "bg-[linear-gradient(155deg,#f3f7ee_0%,#e3eedb_48%,#d2e3c7_100%)]",
    ring: "border-forest/12",
    glow: "bg-[radial-gradient(circle_at_42%_36%,rgba(229,184,75,0.32),rgba(229,184,75,0.08)_52%,transparent_72%)]",
    shadow: "drop-shadow-[0_26px_22px_rgba(36,92,56,0.16)]",
    captionBorder: "border-forest/15",
    captionText: "text-forest/85",
    bottomFade: "from-[#d2e3c7]/80 via-[#e3eedb]/35 to-transparent",
  },
  forest: {
    surface:
      "bg-[linear-gradient(160deg,#eef4e9_0%,#dbe8d2_50%,#c9dcbe_100%)]",
    ring: "border-forest/12",
    glow: "bg-[radial-gradient(circle_at_44%_38%,rgba(229,184,75,0.34),rgba(229,184,75,0.08)_50%,transparent_72%)]",
    shadow: "drop-shadow-[0_26px_22px_rgba(36,92,56,0.18)]",
    captionBorder: "border-forest/15",
    captionText: "text-forest-deep/85",
    bottomFade: "from-[#c9dcbe]/85 via-[#dbe8d2]/35 to-transparent",
  },
  parchment: {
    surface:
      "bg-[linear-gradient(150deg,#fffaf0_0%,#f6ecd8_52%,#ecdec4_100%)]",
    ring: "border-forest/12",
    glow: "bg-[radial-gradient(circle_at_44%_34%,rgba(229,184,75,0.4),rgba(229,184,75,0.1)_52%,transparent_72%)]",
    shadow: "drop-shadow-[0_28px_24px_rgba(74,49,19,0.16)]",
    captionBorder: "border-forest/15",
    captionText: "text-forest/85",
    bottomFade: "from-[#ecdec4]/85 via-[#f6ecd8]/35 to-transparent",
  },
};
