import { BookOpen, MessageCircle, ShoppingBag } from 'lucide-react';
import { TrackedPurchaseLink } from '@/components/tracked-purchase-link';
import { siteConfig } from '@/lib/site-config';
import { siteContent } from '@/lib/site-content';

type PurchaseLinksProps = { className?: string; compact?: boolean };

export function PurchaseLinks({
  className = '',
  compact = false,
}: PurchaseLinksProps) {
  const common = compact ? 'button button--compact' : 'button';
  const physicalVariant = siteConfig.kiwifyUrl
    ? 'button--secondary'
    : 'button--primary';
  return (
    <div
      className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}
    >
      {siteConfig.kiwifyUrl ? (
        <TrackedPurchaseLink
          ariaLabel="Comprar o e-book pela Kiwify"
          className={`${common} button--primary`}
          destination="kiwify"
          href={siteConfig.kiwifyUrl}
        >
          <ShoppingBag aria-hidden="true" />
          <span>{siteContent.purchase.kiwifyButton}</span>
        </TrackedPurchaseLink>
      ) : (
        <span
          aria-disabled="true"
          className={`${common} button--primary cursor-not-allowed opacity-65`}
          title="Link da Kiwify ainda não informado"
        >
          <ShoppingBag aria-hidden="true" />
          <span>{siteContent.purchase.kiwifyUnavailable}</span>
        </span>
      )}
      {siteConfig.whatsappUrl ? (
        <TrackedPurchaseLink
          className={`${common} ${physicalVariant}`}
          destination="whatsapp"
          href={siteConfig.whatsappUrl}
        >
          <MessageCircle aria-hidden="true" />
          <span>{siteContent.purchase.physicalButton}</span>
        </TrackedPurchaseLink>
      ) : (
        <span
          aria-disabled="true"
          className={`${common} ${physicalVariant} cursor-not-allowed opacity-65`}
          title="WhatsApp oficial ainda não informado"
        >
          <MessageCircle aria-hidden="true" />
          <span>
            {siteContent.purchase.physicalButton} <small>[link pendente]</small>
          </span>
        </span>
      )}
      {siteConfig.amazonUrl ? (
        <TrackedPurchaseLink
          className={`${common} button--secondary`}
          destination="amazon"
          href={siteConfig.amazonUrl}
        >
          <BookOpen aria-hidden="true" />
          <span>{siteContent.purchase.ebookButton}</span>
        </TrackedPurchaseLink>
      ) : (
        <span
          className={`${common} button--secondary cursor-not-allowed opacity-65`}
          aria-disabled="true"
          title="Link da Amazon ainda não informado"
        >
          <BookOpen aria-hidden="true" />
          <span>
            {siteContent.purchase.ebookButton} <small>[link pendente]</small>
          </span>
        </span>
      )}
    </div>
  );
}
