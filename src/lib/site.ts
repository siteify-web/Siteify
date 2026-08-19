export const SITE_URL = "https://siteify.studio";

export const PROJECT_SLUGS = [
  "vaultline",
  "promptforge",
  "haloskin",
  "carbontrail",
] as const;

export type SocialKey = "instagram" | "x" | "linkedin" | "dribbble";

export const SOCIAL_URLS: Record<SocialKey, string> = {
  instagram: "https://instagram.com/siteify.studio",
  x: "https://x.com/siteify.studio",
  linkedin: "https://linkedin.com/company/siteify",
  dribbble: "https://dribbble.com/siteify",
};

export const SOCIAL_KEYS: SocialKey[] = [
  "instagram",
  "x",
  "linkedin",
  "dribbble",
];

export const SOCIALS: { key: SocialKey; label: string; url: string }[] = [
  { key: "instagram", label: "اینستاگرام", url: SOCIAL_URLS.instagram },
  { key: "x", label: "ایکس", url: SOCIAL_URLS.x },
  { key: "linkedin", label: "لینکدین", url: SOCIAL_URLS.linkedin },
  { key: "dribbble", label: "دریبل", url: SOCIAL_URLS.dribbble },
];
