ALTER TYPE public.app_role ADD VALUE IF NOT EXISTS 'manager';
ALTER TYPE public.app_role ADD VALUE IF NOT EXISTS 'staff';

CREATE POLICY "Admins can view all roles" ON public.user_roles FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can insert roles" ON public.user_roles FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update roles" ON public.user_roles FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can delete roles" ON public.user_roles FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE TABLE public.branches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL, name_ur text, city text, address text, phone text,
  is_default boolean NOT NULL DEFAULT false, is_active boolean NOT NULL DEFAULT true,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.branches TO authenticated;
GRANT SELECT ON public.branches TO anon;
GRANT ALL ON public.branches TO service_role;
ALTER TABLE public.branches ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view branches" ON public.branches FOR SELECT USING (true);
CREATE POLICY "Admins manage branches ins" ON public.branches FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins manage branches upd" ON public.branches FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins manage branches del" ON public.branches FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER trg_branches_updated BEFORE UPDATE ON public.branches FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.branches (name, name_ur, city, address, phone, is_default) VALUES ('Bindawood Restaurant', 'بن داؤد', 'Kamra Kalan', 'Hattian Village, Kamra Kalan, Pakistan', '0315 0642111', true);

CREATE TABLE public.restaurant_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  branch_id uuid REFERENCES public.branches(id) ON DELETE CASCADE,
  name text NOT NULL DEFAULT '', name_ur text, tagline text, tagline_ur text,
  description text, description_ur text, about text, about_ur text, mission text, vision text,
  phone text, phone_secondary text, whatsapp text, email text, address text, address_ur text, maps_embed text,
  facebook_url text, instagram_url text, tiktok_url text, youtube_url text, snapchat_url text, twitter_url text,
  primary_color text DEFAULT '#14532D', secondary_color text DEFAULT '#D4AF37', accent_color text DEFAULT '#F97316',
  logo_url text, favicon_url text, hero_image_url text,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.restaurant_settings TO authenticated;
GRANT SELECT ON public.restaurant_settings TO anon;
GRANT ALL ON public.restaurant_settings TO service_role;
ALTER TABLE public.restaurant_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view settings" ON public.restaurant_settings FOR SELECT USING (true);
CREATE POLICY "Admins settings ins" ON public.restaurant_settings FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins settings upd" ON public.restaurant_settings FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins settings del" ON public.restaurant_settings FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER trg_settings_updated BEFORE UPDATE ON public.restaurant_settings FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.restaurant_settings (name, name_ur, tagline, description, phone, whatsapp, address) VALUES ('Bindawood Restaurant', 'بن داؤد', 'Premium Family Dining', 'A premium family restaurant in Kamra Kalan.', '0315 0642111', '923150642111', 'Hattian Village, Kamra Kalan, Pakistan');

CREATE TABLE public.pages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL, title_ur text, slug text NOT NULL UNIQUE, content jsonb NOT NULL DEFAULT '{}'::jsonb,
  featured_image text, meta_title text, meta_description text, meta_keywords text, og_image text,
  is_published boolean NOT NULL DEFAULT true, sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.pages TO authenticated;
GRANT SELECT ON public.pages TO anon;
GRANT ALL ON public.pages TO service_role;
ALTER TABLE public.pages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view published pages" ON public.pages FOR SELECT USING (is_published = true OR public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins pages ins" ON public.pages FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins pages upd" ON public.pages FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins pages del" ON public.pages FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER trg_pages_updated BEFORE UPDATE ON public.pages FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TABLE public.homepage_sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  section_type text NOT NULL, title text, title_ur text, subtitle text, subtitle_ur text,
  config jsonb NOT NULL DEFAULT '{}'::jsonb, image_url text, sort_order int NOT NULL DEFAULT 0,
  is_enabled boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.homepage_sections TO authenticated;
GRANT SELECT ON public.homepage_sections TO anon;
GRANT ALL ON public.homepage_sections TO service_role;
ALTER TABLE public.homepage_sections ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view sections" ON public.homepage_sections FOR SELECT USING (true);
CREATE POLICY "Admins sections ins" ON public.homepage_sections FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins sections upd" ON public.homepage_sections FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins sections del" ON public.homepage_sections FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER trg_sections_updated BEFORE UPDATE ON public.homepage_sections FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.homepage_sections (section_type, title, subtitle, sort_order) VALUES
  ('hero', 'Authentic Flavors, Premium Family Dining', 'Experience the finest BBQ and traditional cuisine', 1),
  ('statistics', 'Our Story in Numbers', NULL, 2),
  ('featured_dishes', 'Featured Dishes', 'Our most loved creations', 3),
  ('why_choose_us', 'Why Choose Us', 'What makes us special', 4),
  ('gallery', 'Gallery', 'A glimpse of our world', 5),
  ('testimonials', 'What Our Guests Say', NULL, 6),
  ('offers', 'Special Offers', NULL, 7),
  ('reservation_cta', 'Reserve Your Table', 'Book your premium dining experience', 8);

CREATE TABLE public.nav_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  location text NOT NULL DEFAULT 'header', label text NOT NULL, label_ur text, url text NOT NULL,
  parent_id uuid REFERENCES public.nav_items(id) ON DELETE CASCADE,
  sort_order int NOT NULL DEFAULT 0, is_enabled boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.nav_items TO authenticated;
GRANT SELECT ON public.nav_items TO anon;
GRANT ALL ON public.nav_items TO service_role;
ALTER TABLE public.nav_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view nav" ON public.nav_items FOR SELECT USING (true);
CREATE POLICY "Admins nav ins" ON public.nav_items FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins nav upd" ON public.nav_items FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins nav del" ON public.nav_items FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER trg_nav_updated BEFORE UPDATE ON public.nav_items FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.nav_items (location, label, url, sort_order) VALUES
  ('header','Home','/',1),('header','About','/about',2),('header','Menu','/menu',3),
  ('header','Gallery','/gallery',4),('header','Reviews','/reviews',5),('header','Contact','/contact',6);

CREATE TABLE public.menu_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL, name_ur text, slug text, icon text, sort_order int NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.menu_categories TO authenticated;
GRANT SELECT ON public.menu_categories TO anon;
GRANT ALL ON public.menu_categories TO service_role;
ALTER TABLE public.menu_categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view categories" ON public.menu_categories FOR SELECT USING (true);
CREATE POLICY "Admins cat ins" ON public.menu_categories FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins cat upd" ON public.menu_categories FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins cat del" ON public.menu_categories FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER trg_cat_updated BEFORE UPDATE ON public.menu_categories FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.menu_categories (name, sort_order) VALUES
  ('BBQ',1),('Biryani',2),('Karahi',3),('Handi',4),('Chinese',5),('Fast Food',6),('Desserts',7),('Drinks',8);

ALTER TABLE public.menu_items
  ADD COLUMN IF NOT EXISTS name_ur text,
  ADD COLUMN IF NOT EXISTS description_ur text,
  ADD COLUMN IF NOT EXISTS discount_price numeric,
  ADD COLUMN IF NOT EXISTS prep_time text,
  ADD COLUMN IF NOT EXISTS spice_level text,
  ADD COLUMN IF NOT EXISTS is_popular boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS category_id uuid REFERENCES public.menu_categories(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS branch_id uuid REFERENCES public.branches(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS available_from date,
  ADD COLUMN IF NOT EXISTS available_to date,
  ADD COLUMN IF NOT EXISTS season_tag text,
  ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();

CREATE TABLE public.menu_item_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  menu_item_id uuid NOT NULL REFERENCES public.menu_items(id) ON DELETE CASCADE,
  image_url text NOT NULL, alt_text text, sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.menu_item_images TO authenticated;
GRANT SELECT ON public.menu_item_images TO anon;
GRANT ALL ON public.menu_item_images TO service_role;
ALTER TABLE public.menu_item_images ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view item images" ON public.menu_item_images FOR SELECT USING (true);
CREATE POLICY "Admins itemimg ins" ON public.menu_item_images FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins itemimg upd" ON public.menu_item_images FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins itemimg del" ON public.menu_item_images FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));

CREATE TABLE public.gallery_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL, slug text, sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.gallery_categories TO authenticated;
GRANT SELECT ON public.gallery_categories TO anon;
GRANT ALL ON public.gallery_categories TO service_role;
ALTER TABLE public.gallery_categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view gcats" ON public.gallery_categories FOR SELECT USING (true);
CREATE POLICY "Admins gcat ins" ON public.gallery_categories FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins gcat upd" ON public.gallery_categories FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins gcat del" ON public.gallery_categories FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));
INSERT INTO public.gallery_categories (name, sort_order) VALUES ('Food',1),('Interior',2),('Exterior',3),('Events',4),('Kitchen',5);

ALTER TABLE public.gallery_images
  ADD COLUMN IF NOT EXISTS title text,
  ADD COLUMN IF NOT EXISTS alt_text text,
  ADD COLUMN IF NOT EXISTS media_type text NOT NULL DEFAULT 'image',
  ADD COLUMN IF NOT EXISTS video_url text;

CREATE TABLE public.feature_cards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL, title_ur text, description text, description_ur text, icon text, image_url text,
  sort_order int NOT NULL DEFAULT 0, is_enabled boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.feature_cards TO authenticated;
GRANT SELECT ON public.feature_cards TO anon;
GRANT ALL ON public.feature_cards TO service_role;
ALTER TABLE public.feature_cards ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view features" ON public.feature_cards FOR SELECT USING (true);
CREATE POLICY "Admins feat ins" ON public.feature_cards FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins feat upd" ON public.feature_cards FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins feat del" ON public.feature_cards FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER trg_feat_updated BEFORE UPDATE ON public.feature_cards FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.feature_cards (title, description, icon, sort_order) VALUES
  ('Premium Quality','Finest ingredients and authentic recipes','ChefHat',1),
  ('Family Friendly','A warm, welcoming space for all ages','Users',2),
  ('Fresh Daily','Prepared fresh every single day','Leaf',3),
  ('Great Value','Premium dining at fair prices','BadgeDollarSign',4);

CREATE TABLE public.statistics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  label text NOT NULL, value text NOT NULL, icon text, sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.statistics TO authenticated;
GRANT SELECT ON public.statistics TO anon;
GRANT ALL ON public.statistics TO service_role;
ALTER TABLE public.statistics ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view stats" ON public.statistics FOR SELECT USING (true);
CREATE POLICY "Admins stats ins" ON public.statistics FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins stats upd" ON public.statistics FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins stats del" ON public.statistics FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER trg_stats_updated BEFORE UPDATE ON public.statistics FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.statistics (label, value, icon, sort_order) VALUES
  ('Rating','4.0','Star',1),('Reviews','596+','MessageSquare',2),
  ('Years of Service','10+','CalendarClock',3),('Customers Served','50K+','Users',4);

CREATE TABLE public.offers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL, title_ur text, description text, description_ur text, banner_image text,
  start_date date, end_date date, is_active boolean NOT NULL DEFAULT true, sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.offers TO authenticated;
GRANT SELECT ON public.offers TO anon;
GRANT ALL ON public.offers TO service_role;
ALTER TABLE public.offers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view offers" ON public.offers FOR SELECT USING (true);
CREATE POLICY "Admins offers ins" ON public.offers FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins offers upd" ON public.offers FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins offers del" ON public.offers FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER trg_offers_updated BEFORE UPDATE ON public.offers FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TABLE public.facilities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL, title_ur text, description text, icon text,
  is_enabled boolean NOT NULL DEFAULT true, sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.facilities TO authenticated;
GRANT SELECT ON public.facilities TO anon;
GRANT ALL ON public.facilities TO service_role;
ALTER TABLE public.facilities ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view facilities" ON public.facilities FOR SELECT USING (true);
CREATE POLICY "Admins fac ins" ON public.facilities FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins fac upd" ON public.facilities FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins fac del" ON public.facilities FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER trg_fac_updated BEFORE UPDATE ON public.facilities FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.facilities (title, icon, sort_order) VALUES
  ('Outdoor Seating','Trees',1),('Delivery','Bike',2),('Takeaway','ShoppingBag',3),
  ('Dine-In','UtensilsCrossed',4),('Wheelchair Access','Accessibility',5),
  ('Kids Menu','Baby',6),('Parking','Car',7),('Private Dining','DoorClosed',8);

CREATE TABLE public.opening_hours (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  day_of_week int NOT NULL, open_time text, close_time text, is_closed boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.opening_hours TO authenticated;
GRANT SELECT ON public.opening_hours TO anon;
GRANT ALL ON public.opening_hours TO service_role;
ALTER TABLE public.opening_hours ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view hours" ON public.opening_hours FOR SELECT USING (true);
CREATE POLICY "Admins hours ins" ON public.opening_hours FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins hours upd" ON public.opening_hours FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins hours del" ON public.opening_hours FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER trg_hours_updated BEFORE UPDATE ON public.opening_hours FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.opening_hours (day_of_week, open_time, close_time) VALUES
  (0,'12:00','23:30'),(1,'12:00','23:30'),(2,'12:00','23:30'),(3,'12:00','23:30'),
  (4,'12:00','23:30'),(5,'12:00','00:00'),(6,'12:00','00:00');

CREATE TABLE public.seo_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_key text NOT NULL UNIQUE, meta_title text, meta_description text, meta_keywords text,
  og_image text, canonical_url text,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.seo_settings TO authenticated;
GRANT SELECT ON public.seo_settings TO anon;
GRANT ALL ON public.seo_settings TO service_role;
ALTER TABLE public.seo_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view seo" ON public.seo_settings FOR SELECT USING (true);
CREATE POLICY "Admins seo ins" ON public.seo_settings FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins seo upd" ON public.seo_settings FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins seo del" ON public.seo_settings FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER trg_seo_updated BEFORE UPDATE ON public.seo_settings FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
INSERT INTO public.seo_settings (page_key, meta_title, meta_description) VALUES
  ('home','Bindawood Restaurant | Premium Family Dining in Kamra Kalan','Authentic BBQ, biryani and traditional cuisine at Bindawood Restaurant.'),
  ('menu','Our Menu | Bindawood Restaurant','Explore our full menu of BBQ, biryani, karahi and more.'),
  ('gallery','Gallery | Bindawood Restaurant','See photos of our food, interior and events.'),
  ('about','About Us | Bindawood Restaurant','Learn about Bindawood Restaurant.'),
  ('contact','Contact | Bindawood Restaurant','Get in touch or find us in Kamra Kalan.');

CREATE TABLE public.media_library (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  url text NOT NULL, thumbnail_url text, file_name text, file_type text, file_size int,
  folder text DEFAULT 'general', alt_text text, created_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.media_library TO authenticated;
GRANT SELECT ON public.media_library TO anon;
GRANT ALL ON public.media_library TO service_role;
ALTER TABLE public.media_library ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view media" ON public.media_library FOR SELECT USING (true);
CREATE POLICY "Admins media ins" ON public.media_library FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins media upd" ON public.media_library FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins media del" ON public.media_library FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));

CREATE TABLE public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL, phone text, email text, message text NOT NULL,
  status text NOT NULL DEFAULT 'new', reply text,
  created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.contact_submissions TO authenticated;
GRANT INSERT ON public.contact_submissions TO anon;
GRANT ALL ON public.contact_submissions TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit contact" ON public.contact_submissions FOR INSERT WITH CHECK (true);
CREATE POLICY "Admins view contact" ON public.contact_submissions FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins update contact" ON public.contact_submissions FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins delete contact" ON public.contact_submissions FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE TRIGGER trg_contact_updated BEFORE UPDATE ON public.contact_submissions FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TABLE public.audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL, user_email text,
  action text NOT NULL, module text NOT NULL, details jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT ON public.audit_logs TO authenticated;
GRANT ALL ON public.audit_logs TO service_role;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins view audit" ON public.audit_logs FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Authed insert audit" ON public.audit_logs FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);