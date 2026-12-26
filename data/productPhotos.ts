/**
 * JIDOKA's own product photographs, or others it has written permission to publish.
 *
 * The space beside every product heading is reserved for one: until a photo is listed here
 * it holds the line drawing. To add a photo, save it in /public/products-media and add a line:
 *
 *   "JID-HINGES": { src: "/products-media/hinges.jpg", alt: "Stainless steel torque hinge, 50 mm", width: 1200, height: 900 },
 *
 * Describe what the photo shows in `alt`. The photo also goes to Google with the product.
 */
export type ProductPhoto = { src: string; alt: string; width: number; height: number };

export const productPhotos: Record<string, ProductPhoto> = {};
