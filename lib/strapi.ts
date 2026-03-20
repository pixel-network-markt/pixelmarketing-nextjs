const STRAPI_URL = process.env.STRAPI_URL || "http://localhost:1337";
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN;

interface StrapiResponse<T> {
  data: T;
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

async function fetchStrapi<T>(
  path: string,
  params?: Record<string, string>
): Promise<StrapiResponse<T> | null> {
  try {
    const url = new URL(`/api${path}`, STRAPI_URL);
    if (params) {
      Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
    }

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (STRAPI_TOKEN) {
      headers.Authorization = `Bearer ${STRAPI_TOKEN}`;
    }

    const res = await fetch(url.toString(), {
      headers,
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

// ---------- Blog posts ----------

export interface StrapiBlogPost {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  excerpt?: string;
  content?: any; // Strapi blocks
  category?: string; // enum: strony-www | seo | marketing | automatyzacje | ai | e-commerce | poradnik
  author?: string;
  seo_title?: string;
  seo_description?: string;
  publishedAt: string;
  cover?: {
    url: string;
    alternativeText?: string;
    width?: number;
    height?: number;
  };
}

export async function getBlogPosts() {
  return fetchStrapi<StrapiBlogPost[]>("/blog-posts", {
    "sort[0]": "publishedAt:desc",
    "populate": "*",
    "pagination[pageSize]": "50",
  });
}

export async function getBlogPost(slug: string) {
  return fetchStrapi<StrapiBlogPost[]>("/blog-posts", {
    "filters[slug][$eq]": slug,
    "populate": "*",
  });
}

export async function getBlogSlugs() {
  return fetchStrapi<StrapiBlogPost[]>("/blog-posts", {
    "fields[0]": "slug",
    "pagination[pageSize]": "200",
  });
}

// ---------- Case studies ----------

export interface StrapiCaseStudy {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  client_name: string;
  client_url?: string;
  category?: string; // enum: strony | sklepy | seo | automatyzacje
  problem_text?: string;
  solution_text?: string;
  results?: any; // JSON
  technologies?: string[]; // JSON array of strings
  featured?: boolean;
  publishedAt: string;
  screenshot?: {
    url: string;
    alternativeText?: string;
    width?: number;
    height?: number;
  };
  gallery?: Array<{
    url: string;
    alternativeText?: string;
  }>;
}

export async function getCaseStudies() {
  return fetchStrapi<StrapiCaseStudy[]>("/case-studies", {
    "sort[0]": "createdAt:desc",
    "populate": "*",
  });
}

export async function getCaseStudy(slug: string) {
  return fetchStrapi<StrapiCaseStudy[]>("/case-studies", {
    "filters[slug][$eq]": slug,
    "populate": "*",
  });
}

// ---------- Service pages ----------

export interface StrapiServicePage {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  description?: string;
  icon?: string;
  pricing_from?: number;
  features?: any; // JSON
  order?: number;
}

export async function getServicePages() {
  return fetchStrapi<StrapiServicePage[]>("/service-pages", {
    "sort[0]": "order:asc",
    "populate": "*",
  });
}

export async function getServicePage(slug: string) {
  return fetchStrapi<StrapiServicePage[]>("/service-pages", {
    "filters[slug][$eq]": slug,
    "populate": "*",
  });
}

// ---------- Helpers ----------

/** Resolve Strapi media URL (relative → absolute) */
export function strapiMediaUrl(url?: string): string {
  if (!url) return "";
  if (url.startsWith("http")) return url;
  return `${STRAPI_URL}${url}`;
}

/** Map Strapi category enum to filter key used in CaseStudyFilters */
export function mapCategoryToFilter(cat?: string): string[] {
  switch (cat) {
    case "strony":
      return ["websites"];
    case "sklepy":
      return ["ecommerce"];
    case "seo":
      return ["seo"];
    case "automatyzacje":
      return ["automation"];
    default:
      return [];
  }
}

/** Map Strapi category enum to display label */
export function mapCategoryToLabel(cat?: string): string {
  switch (cat) {
    case "strony":
      return "Strony WWW";
    case "sklepy":
      return "E-commerce";
    case "seo":
      return "SEO";
    case "automatyzacje":
      return "Automatyzacje / AI";
    default:
      return "";
  }
}
