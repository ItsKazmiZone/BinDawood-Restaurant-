import { useQuery } from "@tanstack/react-query";
import { db } from "@/lib/db";
import { RESTAURANT, OPENING_HOURS } from "@/lib/constants";

export type RestaurantSettings = {
  id: string;
  name: string | null;
  name_ur: string | null;
  tagline: string | null;
  tagline_ur: string | null;
  description: string | null;
  description_ur: string | null;
  about: string | null;
  about_ur: string | null;
  mission: string | null;
  vision: string | null;
  phone: string | null;
  phone_secondary: string | null;
  whatsapp: string | null;
  email: string | null;
  address: string | null;
  address_ur: string | null;
  maps_embed: string | null;
  facebook_url: string | null;
  instagram_url: string | null;
  tiktok_url: string | null;
  youtube_url: string | null;
  snapchat_url: string | null;
  twitter_url: string | null;
  primary_color: string | null;
  secondary_color: string | null;
  accent_color: string | null;
  logo_url: string | null;
  favicon_url: string | null;
  hero_image_url: string | null;
};

export type OpeningHour = {
  day_of_week: number;
  open_time: string | null;
  close_time: string | null;
  is_closed: boolean;
};

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

/** Convert a stored phone (e.g. "0321 3858532") to a tel: target (+92...). */
export function toTel(phone: string | null | undefined): string {
  if (!phone) return RESTAURANT.phoneTel;
  const digits = phone.replace(/\D/g, "");
  if (!digits) return RESTAURANT.phoneTel;
  if (digits.startsWith("92")) return `+${digits}`;
  if (digits.startsWith("0")) return `+92${digits.slice(1)}`;
  return `+${digits}`;
}

/** Format "12:00" -> "12 PM"; "23:30" -> "11:30 PM". */
function fmtTime(t: string | null): string {
  if (!t) return "";
  const [hStr, mStr] = t.split(":");
  let h = Number(hStr);
  const m = Number(mStr);
  const period = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return m ? `${h}:${String(m).padStart(2, "0")} ${period}` : `${h} ${period}`;
}

export type DerivedSettings = {
  name: string;
  nameUr: string;
  tagline: string;
  description: string;
  about: string;
  mission: string;
  vision: string;
  phone: string;
  phoneTel: string;
  phoneSecondary: string | null;
  whatsapp: string;
  email: string | null;
  address: string;
  mapsEmbed: string | null;
  mapsQuery: string;
  facebook: string | null;
  instagram: string | null;
  tiktok: string | null;
  youtube: string | null;
  twitter: string | null;
  logoUrl: string | null;
  faviconUrl: string | null;
  heroImageUrl: string | null;
  primaryColor: string | null;
  accentColor: string | null;
  raw: RestaurantSettings | null;
  isLoading: boolean;
};

export function useSettings(): DerivedSettings {
  const { data, isLoading } = useQuery({
    queryKey: ["restaurant_settings"],
    queryFn: async () => {
      const { data } = await db
        .from("restaurant_settings")
        .select("*")
        .limit(1)
        .maybeSingle();
      return (data as RestaurantSettings | null) ?? null;
    },
    staleTime: 30_000,
  });

  const s = data;
  const name = s?.name?.trim() || RESTAURANT.name;
  const phone = s?.phone?.trim() || RESTAURANT.phone;
  const address = s?.address?.trim() || RESTAURANT.address;

  return {
    name,
    nameUr: s?.name_ur?.trim() || RESTAURANT.urduName,
    tagline: s?.tagline?.trim() || "Premium Family Dining",
    description:
      s?.description?.trim() ||
      "Enjoy premium Pakistani, BBQ, Chinese and traditional cuisine in a comfortable family-friendly environment.",
    about:
      s?.about?.trim() ||
      "Bindawood Restaurant was founded to serve authentic, flavour-rich Pakistani cuisine in a warm, welcoming setting where families feel at home.",
    mission:
      s?.mission?.trim() ||
      "To deliver consistently high-quality food, genuine hospitality and a comfortable family dining experience to every guest.",
    vision:
      s?.vision?.trim() ||
      "To become the leading family dining destination in the region, celebrated for authentic flavours and memorable experiences.",
    phone,
    phoneTel: toTel(s?.phone),
    phoneSecondary: s?.phone_secondary?.trim() || null,
    whatsapp: s?.whatsapp?.replace(/\D/g, "") || RESTAURANT.whatsapp,
    email: s?.email?.trim() || null,
    address,
    mapsEmbed: s?.maps_embed?.trim() || null,
    mapsQuery: address || RESTAURANT.mapsQuery,
    facebook: s?.facebook_url?.trim() || null,
    instagram: s?.instagram_url?.trim() || null,
    tiktok: s?.tiktok_url?.trim() || null,
    youtube: s?.youtube_url?.trim() || null,
    twitter: s?.twitter_url?.trim() || null,
    logoUrl: s?.logo_url?.trim() || null,
    faviconUrl: s?.favicon_url?.trim() || null,
    heroImageUrl: s?.hero_image_url?.trim() || null,
    primaryColor: s?.primary_color?.trim() || null,
    accentColor: s?.accent_color?.trim() || null,
    raw: s ?? null,
    isLoading,
  };
}

export function useOpeningHours(): { day: string; hours: string }[] {
  const { data } = useQuery({
    queryKey: ["opening_hours"],
    queryFn: async () => {
      const { data } = await db
        .from("opening_hours")
        .select("*")
        .order("day_of_week", { ascending: true });
      return (data as OpeningHour[] | null) ?? [];
    },
    staleTime: 30_000,
  });

  if (!data || data.length === 0) return OPENING_HOURS;

  return data.map((h) => ({
    day: DAY_NAMES[h.day_of_week] ?? `Day ${h.day_of_week}`,
    hours: h.is_closed
      ? "Closed"
      : `${fmtTime(h.open_time)} – ${fmtTime(h.close_time)}`,
  }));
}
