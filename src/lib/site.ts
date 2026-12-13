export const SITE = {
  name: 'North Brook Rd',
  tagline: 'Plain answers about heat pumps and home upgrades, and help finding a good installer.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://northbrookrd.com',
  // Keep search engines out until the real domain is connected. Set SITE_INDEXABLE=true on Vercel to open up.
  indexable: process.env.SITE_INDEXABLE === 'true',
};

export const DISCLOSURE =
  "We're a free referral service. We connect homeowners with licensed, vetted installers, who pay us for introductions. You never pay us anything.";
