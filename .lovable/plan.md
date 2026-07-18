## Goal
Build a reusable restaurant CMS platform (not Bindawood-specific) where the owner manages 100% of site content — pages, sections, navigation, menu, media, SEO, settings — with no hardcoded content and no code edits. Delivered in phases; each phase is shippable.

## Current state
- Tables: `menu_items`, `gallery_images`, `reviews`, `reservations`, `site_content`, `user_roles`.
- `/admin` is one tabbed page. Roles: `admin` only (first signup auto-admin). No storage buckets. Public site uses hardcoded constants.

## Architecture principles
- **Backend**: Lovable Cloud. Writes via `createServerFn` + `requireSupabaseAuth` + role check; public reads via publishable-key client with narrow `anon` SELECT policies. Every public table gets GRANTs in its migration.
- **i18n-ready**: bilingual fields stored as paired columns (`name`, `name_ur`) or JSONB `{en, ur}` for rich content. English + Urdu (RTL) from day one.
- **Future-proof schema**: a `branches` table with `branch_id` FKs (nullable, default branch) on content tables, so multi-branch / online ordering / loyalty / coupons / customer accounts can be added later without refactor.
- **Media**: public `media` bucket; store URLs + metadata in `media_library`. Lazy loading + CDN delivery (bucket is CDN-backed); thumbnail/compression on upload.
- **Roles**: `admin | manager | staff` via `user_roles` + `has_role`.

## Phased plan

### Phase 1 — Foundation
- Storage `media` bucket + RLS.
- Extend `app_role` enum (admin/manager/staff); role-management UI.
- New tables (GRANTs + RLS + updated_at triggers), all branch-aware & bilingual where relevant:
  - `branches`, `restaurant_settings` (singleton-per-branch: names, tagline, description, about/mission/vision, contacts, socials, theme colors, logo/favicon/hero)
  - `pages` (custom pages: title, slug, SEO, rich content JSONB, featured image, status)
  - `homepage_sections` (type, title, subtitle, config JSONB, image, sort_order, enabled) — fully dynamic page builder
  - `nav_items` (location: header/footer, label, url, parent_id, sort_order)
  - `menu_categories`, extended `menu_items` (urdu name, discount price, prep time, spice level, popular, availability schedule, multiple images)
  - `menu_item_images` (main + additional images per dish)
  - `feature_cards`, `statistics`, `offers`, `facilities`, `opening_hours`, `seo_settings`
  - `gallery_categories`, extended `gallery_images` (alt text, video support)
  - `contact_submissions` (name/phone/email/message, status, reply)
  - `media_library`, `audit_logs` (user, action, module, timestamp, details)

### Phase 2 — Admin shell + Dashboard
- Sidebar admin layout under `_authenticated` group; sections for every module.
- Dashboard: total/today reservations, menu items, gallery, reviews, visitors, popular dishes, recent activity (from audit logs).
- Reusable primitives: data table, WYSIWYG rich-text editor, image-upload field (compress + thumbnail), drag-and-drop reorder, enable/disable toggles, bilingual input pairs.

### Phase 3 — Content modules
- Restaurant Settings (info, branding uploads, contact, social, theme).
- **Page Builder**: create/edit/delete/reorder/enable sections via drag-and-drop (Hero, Featured Dishes, Gallery, Testimonials, Statistics, Offers, Reservation CTA).
- **Navigation Management**: header + footer menus CRUD + reorder.
- **Custom Pages** with WYSIWYG + SEO + slug + featured image.
- Menu management (categories + items, multiple images per dish, duplicate, search, filter, availability scheduling, seasonal hide, homepage featuring).
- Gallery (categories, image/video, bulk upload, captions, alt text, reorder).
- Reviews/testimonials (feature toggle).
- Reservations with **calendar view** (daily/weekly/monthly) + statuses (Pending, Confirmed, Seated, Completed, Cancelled, No Show).
- Contact submissions (view, reply, resolve).
- Offers, Facilities, Opening Hours, SEO per page, Media Library.
- Audit Logs viewer.
- Backup & Restore: export DB/menu/reservations/reviews as CSV / Excel / JSON.

### Phase 4 — Wire public site to DB
- Replace all hardcoded constants (Home, Menu, Gallery, About, Contact, Reviews) with data from tables via public server functions/loaders.
- Render homepage from `homepage_sections` order/config. Header/footer from `nav_items`. Custom pages from `pages` by slug.
- Dynamic per-route SEO from `seo_settings`. Dynamic theme colors + logo/favicon from settings. Urdu/RTL toggle.

### Phase 5 — Notifications & polish
- In-admin notifications (new reservations, contact submissions, reviews).
- Optional email (Lovable email infra) + WhatsApp deep-links.
- Performance pass: lazy loading, image compression/thumbnails verified.

## Suggested first iteration
Phase 1 + Phase 2 (DB, storage, roles, admin shell, dashboard, shared CRUD/WYSIWYG/upload primitives), then build modules iteratively.

## Notes / deferrals
- Multi-branch, online ordering, delivery tracking, loyalty, coupons, customer accounts: schema accommodates them now (branch FKs, extensible tables); UI built later.
- True CDN image compression/thumbnailing uses client-side compression on upload + bucket CDN; advanced server transforms can be added later.
