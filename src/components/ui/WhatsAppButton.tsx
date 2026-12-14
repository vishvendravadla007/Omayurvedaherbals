import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { ButtonLink, type ButtonSize, type ButtonVariant } from "@/components/ui/Button";
import { getWhatsAppEnquiryLink, isWhatsAppConfigured } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type WhatsAppButtonProps = {
  productName?: string;
  context?: string;
  label?: string;
  ariaLabel?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  showArrow?: boolean;
};

export function WhatsAppButton({
  productName,
  context,
  label = "WhatsApp Enquiry",
  ariaLabel,
  variant = "whatsapp",
  size = "md",
  className,
  showArrow = false,
}: WhatsAppButtonProps) {
  const { href, external } = getWhatsAppEnquiryLink({ productName, context });
  const configured = isWhatsAppConfigured();

  return (
    <ButtonLink
      href={href}
      external={external}
      variant={variant}
      size={size}
      className={cn(className)}
      icon={<WhatsAppIcon className="size-4" />}
      showArrow={showArrow}
      aria-label={
        configured
          ? ariaLabel ?? label
          : `${ariaLabel ?? label} — WhatsApp number coming soon, opens the contact page`
      }
      title={
        configured
          ? undefined
          : "The WhatsApp number is being confirmed. This opens the contact page."
      }
    >
      {label}
    </ButtonLink>
  );
}
