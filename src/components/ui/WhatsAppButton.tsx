import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import {
  ButtonLink,
  type ButtonSize,
  type ButtonVariant,
} from "@/components/ui/Button";
import { getWhatsAppEnquiryLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type WhatsAppButtonProps = {
  productName?: string;
  price?: string;
  context?: string;
  whatsappNumber?: string;
  businessName?: string;
  label?: string;
  ariaLabel?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  showArrow?: boolean;
};

export function WhatsAppButton({
  productName,
  price,
  context,
  whatsappNumber,
  businessName,
  label = "Order on WhatsApp",
  ariaLabel,
  variant = "whatsapp",
  size = "md",
  className,
  showArrow = false,
}: WhatsAppButtonProps) {
  const { href, external } = getWhatsAppEnquiryLink({
    productName,
    price,
    context,
    whatsappNumber,
    businessName,
  });

  return (
    <ButtonLink
      href={href}
      external={external}
      variant={variant}
      size={size}
      className={cn(className)}
      icon={<WhatsAppIcon className="size-4" />}
      showArrow={showArrow}
      aria-label={ariaLabel ?? label}
    >
      {label}
    </ButtonLink>
  );
}
