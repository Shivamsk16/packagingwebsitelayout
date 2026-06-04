/** Verified Unsplash URLs (404-safe) */
function unsplash(id: string, width: number, quality = 80) {
  return `https://images.unsplash.com/photo-${id}?w=${width}&q=${quality}&auto=format`;
}

export const images = {
  hero: {
    main: unsplash("1544947950-fa07a98d237f", 900, 85),
    cardBox: unsplash("1549465220-1a8b9238cd48", 400),
    cardBeauty: unsplash("1596462502278-27bfdc403348", 400),
    cardBag: unsplash("1553062407-98eeb64c6a62", 400),
  },
  products: {
    boxes: unsplash("1549465220-1a8b9238cd48", 800),
    bags: unsplash("1553062407-98eeb64c6a62", 800),
    pouches: unsplash("1556909114-f6e7ad7d3136", 800),
    luxury: unsplash("1544947950-fa07a98d237f", 800),
    food: unsplash("1556909114-f6e7ad7d3136", 800),
    cosmetic: unsplash("1596462502278-27bfdc403348", 800),
    retail: unsplash("1607082349566-187342175e2f", 800),
  },
  industries: {
    food: unsplash("1504674900247-0877df9cc836", 1200),
    cosmetics: unsplash("1522335789203-aabd1fc54bc9", 1200),
    fashion: unsplash("1523275335684-37898b6baf30", 1200),
    jewelry: unsplash("1515562141207-7a88fb7ce338", 1200),
    electronics: unsplash("1498049794561-7780e7231661", 1200),
    cannabis: unsplash("1607619056574-7b8d3ee536b2", 1200),
    retail: unsplash("1441986300917-64674bd600d8", 1200),
  },
  caseStudies: {
    auroraBefore: unsplash("1573408301185-9146fe634ad0", 600),
    auroraAfter: unsplash("1596462502278-27bfdc403348", 600),
    novaBefore: unsplash("1565299624946-b28f40a0ae38", 600),
    novaAfter: unsplash("1556909114-f6e7ad7d3136", 600),
    velvetBefore: unsplash("1573408301185-9146fe634ad0", 600),
    velvetAfter: unsplash("1515562141207-7a88fb7ce338", 600),
    peakBefore: unsplash("1586528116311-ad8dd3c8310d", 600),
    peakAfter: unsplash("1549465220-1a8b9238cd48", 600),
  },
  avatars: {
    sarah: unsplash("1494790108377-be9c29b29330", 200),
    marcus: unsplash("1472099645785-5658abf4ff4e", 200),
    elena: unsplash("1438761681033-6461ffad8d80", 200),
  },
} as const;
