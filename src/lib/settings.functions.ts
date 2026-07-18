import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";

export type PublicSettings = {
  name: string;
  description: string;
  logoUrl: string | null;
  faviconUrl: string | null;
  ogImage: string | null;
};

const FALLBACK: PublicSettings = {
  name: "Bindawood Restaurant",
  description:
    "Enjoy premium BBQ, Biryani, Pakistani and Chinese cuisine at Bindawood Restaurant. Family dining, outdoor seating, reservations and delivery available.",
  logoUrl: null,
  faviconUrl: null,
  ogImage: null,
};

/** Public, unauthenticated read of branding/SEO fields for SSR head tags. */
export const getPublicSettings = createServerFn({ method: "GET" }).handler(
  async (): Promise<PublicSettings> => {
    try {
      const supabase = createClient(
        process.env.SUPABASE_URL!,
        process.env.SUPABASE_PUBLISHABLE_KEY!,
        { auth: { persistSession: false, autoRefreshToken: false } },
      );
      const { data } = await supabase
        .from("restaurant_settings")
        .select("name, description, logo_url, favicon_url, hero_image_url")
        .limit(1)
        .maybeSingle();

      if (!data) return FALLBACK;
      return {
        name: (data.name as string)?.trim() || FALLBACK.name,
        description:
          (data.description as string)?.trim() || FALLBACK.description,
        logoUrl: (data.logo_url as string)?.trim() || null,
        faviconUrl: (data.favicon_url as string)?.trim() || null,
        ogImage: (data.hero_image_url as string)?.trim() || null,
      };
    } catch {
      return FALLBACK;
    }
  },
);
