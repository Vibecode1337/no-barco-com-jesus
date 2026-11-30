import { MessageCircle, ShoppingBag } from 'lucide-react';
import { TrackedPurchaseLink } from '@/components/tracked-purchase-link';
import { siteConfig } from '@/lib/site-config';
import { siteContent } from '@/lib/site-content';

export function KiwifyPurchaseLink({ className = '' }: { className?: string }) {
  return (
    <TrackedPurchaseLink
      className={`button button--primary ${className}`}
      destination="kiwify"
      href={siteConfig.kiwifyUrl}
    >
      <ShoppingBag aria-hidden="true" />
      <span>{siteContent.purchase.kiwifyButton}</span>
    </TrackedPurchaseLink>
  );
}

export function PurchaseLinks({ className = '' }: { className?: string }) {
  return (
    <div className={`space-y-3 ${className}`}>
      <p className="text-sm leading-6 text-muted-foreground">
        E-book pela Kiwify{' '}
        <span className="ml-1 whitespace-nowrap font-semibold text-foreground">
          {siteContent.purchase.kiwifyPrice}
        </span>
      </p>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <KiwifyPurchaseLink />
        <TrackedPurchaseLink
          className="button button--secondary"
          destination="whatsapp"
          href={siteConfig.whatsappUrl}
        >
          <MessageCircle aria-hidden="true" />
          <span>{siteContent.purchase.physicalButton}</span>
        </TrackedPurchaseLink>
      </div>
      <p className="text-sm leading-6 text-muted-foreground">
        Prefere a Amazon?{' '}
        <TrackedPurchaseLink
          className="inline-block py-1 text-foreground underline underline-offset-4"
          destination="amazon"
          href={siteConfig.amazonUrl}
        >
          Comprar edição Kindle.
        </TrackedPurchaseLink>
      </p>
    </div>
  );
}
