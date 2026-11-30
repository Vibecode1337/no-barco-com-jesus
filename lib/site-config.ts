const instagramHandle = '@simone.leitee_';
const placeholderDescription =
  'Em No Barco com Jesus, Simone Leite conduz uma jornada de fé, acolhimento e reconstrução interior diante da rejeição, das perdas e do luto.';

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://no-barco-com-jesus.vercel.app';
const siteDescription =
  process.env.NEXT_PUBLIC_SITE_DESCRIPTION ?? placeholderDescription;
const isPublicUrl =
  siteUrl.startsWith('https://') && !siteUrl.includes('seudominio');
const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? '';

export const siteConfig = {
  title: 'No Barco com Jesus',
  subtitle: 'Da rejeição à paz que restaura o coração',
  author: 'Simone Leite',
  instagramUrl: `https://www.instagram.com/${instagramHandle.slice(1)}/`,
  instagramHandle,
  siteName: 'No Barco com Jesus — Simone Leite',
  siteUrl,
  siteDescription,
  socialImageUrl:
    process.env.NEXT_PUBLIC_SOCIAL_IMAGE_URL ??
    'https://no-barco-com-jesus.vercel.app/og.png',
  indexingEnabled:
    isPublicUrl && !siteDescription.toUpperCase().includes('[PLACEHOLDER'),
  whatsappNumber: '(22) 99615-6377',
  supportEmail: 'si.leite.psi@gmail.com',
  kiwifyUrl: 'https://pay.kiwify.com.br/3zqEfmo',
  kiwifyRefundUrl: 'https://reembolso.kiwify.com.br/',
  whatsappUrl: 'https://wa.me/5522996156377',
  amazonUrl: 'https://www.amazon.com.br/dp/B0FZQFS77Y',
  metaPixelId,
  metaPixelEnabled: /^\d+$/.test(metaPixelId),
} as const;
