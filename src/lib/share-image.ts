/**
 * Default link-preview image (Facebook, WhatsApp, iMessage, LinkedIn, X).
 *
 * The file itself lives at src/app/opengraph-image.jpg, so routes without
 * their own openGraph metadata pick it up automatically. In Next 14 a page
 * that sets `openGraph` replaces the parent's object, file-based image
 * included, so pages with their own openGraph spread this in explicitly.
 * /connect has its own image in src/app/connect/.
 */
export const SHARE_IMAGES = [
  {
    url: "/opengraph-image.jpg",
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: "InstaKey Pro Locksmith: 24/7 mobile locksmith in Tampa Bay. Car lockout $50, house lockout $80. Call (954) 662-2972.",
  },
];
