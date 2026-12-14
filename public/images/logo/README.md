# Original logo

The client's original Omayurveda Herbals artwork is integrated here in its true
red and green.

| File | Purpose |
| --- | --- |
| `omayurveda-logo-original.jpeg` | Untouched source file, kept for reference. |
| `omayurveda-logo.png` | Tightly cropped, transparent-background web crop used by the site. |

The logo is wired through `brand.logo` in `src/config/site.ts`:

- `src` — `/images/logo/omayurveda-logo.png`
- `srcOnDark` — optional dedicated light-on-dark artwork; leave empty to use the
  full-colour logo on its cream plaque.
- `supplied` — `true`

To replace the artwork, drop in the new file and update `src`, `width` and
`height`. Keep the logo's true colours; no CSS filters or recolouring are
applied. If a light-on-dark variant arrives, add it as `srcOnDark` and it will
be used directly without the plaque.
