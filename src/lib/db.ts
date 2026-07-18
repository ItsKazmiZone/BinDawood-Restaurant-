import { supabase } from "@/integrations/supabase/client";

// The generated Database types may lag behind new migrations during development,
// so we expose a loosely-typed accessor for the app tables.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const db = supabase as any;

export type MenuItem = {
  id: string;
  name: string;
  category: string;
  description: string | null;
  price: number;
  image_url: string | null;
  is_available: boolean;
  is_featured: boolean;
  sort_order: number;
};

export type Review = {
  id: string;
  customer_name: string;
  rating: number;
  review_text: string;
  is_approved: boolean;
  is_featured: boolean;
  created_at: string;
};

export type Reservation = {
  id: string;
  full_name: string;
  phone: string;
  reservation_date: string;
  reservation_time: string;
  guests: number;
  occasion: string | null;
  special_request: string | null;
  status: string;
  created_at: string;
};

export type GalleryImage = {
  id: string;
  image_url: string;
  caption: string | null;
  category: string;
  sort_order: number;
};
