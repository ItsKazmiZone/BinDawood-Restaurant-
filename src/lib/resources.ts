import {
  LayoutDashboard, CalendarDays, UtensilsCrossed, Star, Images, FileText,
  Settings, Layers, Tag, Sparkles, BarChart3, Building2,
  Clock, Search, MailOpen, ScrollText, FolderOpen, ListTree, Users, ImageDown,
} from "lucide-react";

export type FieldType =
  | "text" | "textarea" | "number" | "boolean" | "select" | "image"
  | "date" | "color" | "richtext";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  options?: { value: string; label: string }[];
  optionsFrom?: { table: string; valueKey: string; labelKey: string };
  required?: boolean;
  rtl?: boolean;
  fullWidth?: boolean;
  default?: unknown;
  help?: string;
  folder?: string;
};

export type Column = { name: string; label: string; type?: "image" | "boolean" | "badge" };

export type Resource = {
  key: string;
  label: string;
  table: string;
  icon: typeof Star;
  fields: Field[];
  columns: Column[];
  orderBy?: { column: string; ascending: boolean };
  reorder?: boolean;
  singleton?: boolean;
  searchable?: string[];
  readOnly?: boolean;
  group: string;
};

const ENABLED: Field = { name: "is_enabled", label: "Enabled", type: "boolean", default: true };
const SORT: Field = { name: "sort_order", label: "Order", type: "number", default: 0 };

export const RESOURCES: Resource[] = [
  // ---------- Branding & settings ----------
  {
    key: "settings", label: "Restaurant Settings", table: "restaurant_settings", icon: Settings,
    singleton: true, group: "Setup",
    columns: [],
    fields: [
      { name: "name", label: "Restaurant Name", type: "text", required: true },
      { name: "name_ur", label: "Urdu Name", type: "text", rtl: true },
      { name: "tagline", label: "Tagline", type: "text" },
      { name: "tagline_ur", label: "Tagline (Urdu)", type: "text", rtl: true },
      { name: "description", label: "Description", type: "textarea", fullWidth: true },
      { name: "about", label: "About Us", type: "textarea", fullWidth: true },
      { name: "mission", label: "Mission", type: "textarea", fullWidth: true },
      { name: "vision", label: "Vision", type: "textarea", fullWidth: true },
      { name: "logo_url", label: "Logo", type: "image", folder: "branding" },
      { name: "favicon_url", label: "Favicon", type: "image", folder: "branding" },
      { name: "hero_image_url", label: "Hero Banner", type: "image", folder: "branding" },
      { name: "primary_color", label: "Primary Color", type: "color" },
      { name: "secondary_color", label: "Secondary (Gold)", type: "color" },
      { name: "accent_color", label: "Accent Color", type: "color" },
      { name: "phone", label: "Phone", type: "text" },
      { name: "phone_secondary", label: "Secondary Phone", type: "text" },
      { name: "whatsapp", label: "WhatsApp Number", type: "text" },
      { name: "email", label: "Email", type: "text" },
      { name: "address", label: "Address", type: "textarea", fullWidth: true },
      { name: "maps_embed", label: "Google Maps Embed Code", type: "textarea", fullWidth: true },
      { name: "facebook_url", label: "Facebook", type: "text" },
      { name: "instagram_url", label: "Instagram", type: "text" },
      { name: "tiktok_url", label: "TikTok", type: "text" },
      { name: "youtube_url", label: "YouTube", type: "text" },
      { name: "snapchat_url", label: "Snapchat", type: "text" },
      { name: "twitter_url", label: "Twitter / X", type: "text" },
    ],
  },
  {
    key: "branches", label: "Branches", table: "branches", icon: Building2, reorder: true, group: "Setup",
    orderBy: { column: "sort_order", ascending: true },
    columns: [{ name: "name", label: "Name" }, { name: "city", label: "City" }, { name: "is_default", label: "Default", type: "boolean" }],
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "name_ur", label: "Urdu Name", type: "text", rtl: true },
      { name: "city", label: "City", type: "text" },
      { name: "address", label: "Address", type: "textarea", fullWidth: true },
      { name: "phone", label: "Phone", type: "text" },
      { name: "is_default", label: "Default Branch", type: "boolean" },
      { name: "is_active", label: "Active", type: "boolean", default: true },
      SORT,
    ],
  },
  // ---------- Homepage / pages ----------
  {
    key: "homepage_sections", label: "Page Builder", table: "homepage_sections", icon: Layers,
    reorder: true, group: "Content", orderBy: { column: "sort_order", ascending: true },
    columns: [{ name: "section_type", label: "Type", type: "badge" }, { name: "title", label: "Title" }, { name: "is_enabled", label: "On", type: "boolean" }],
    fields: [
      {
        name: "section_type", label: "Section Type", type: "select", required: true,
        options: ["hero", "featured_dishes", "gallery", "testimonials", "statistics", "offers", "why_choose_us", "facilities", "reservation_cta", "custom"].map((v) => ({ value: v, label: v })),
      },
      { name: "title", label: "Title", type: "text" },
      { name: "title_ur", label: "Title (Urdu)", type: "text", rtl: true },
      { name: "subtitle", label: "Subtitle", type: "text", fullWidth: true },
      { name: "subtitle_ur", label: "Subtitle (Urdu)", type: "text", rtl: true, fullWidth: true },
      { name: "image_url", label: "Background / Image", type: "image", folder: "sections" },
      ENABLED, SORT,
    ],
  },
  {
    key: "pages", label: "Custom Pages", table: "pages", icon: FileText, group: "Content",
    orderBy: { column: "sort_order", ascending: true }, searchable: ["title", "slug"],
    columns: [{ name: "title", label: "Title" }, { name: "slug", label: "Slug" }, { name: "is_published", label: "Live", type: "boolean" }],
    fields: [
      { name: "title", label: "Page Title", type: "text", required: true },
      { name: "title_ur", label: "Title (Urdu)", type: "text", rtl: true },
      { name: "slug", label: "Slug (e.g. privacy-policy)", type: "text", required: true },
      { name: "featured_image", label: "Featured Image", type: "image", folder: "pages" },
      { name: "content", label: "Content", type: "richtext", fullWidth: true },
      { name: "meta_title", label: "Meta Title", type: "text" },
      { name: "meta_description", label: "Meta Description", type: "textarea", fullWidth: true },
      { name: "meta_keywords", label: "Keywords", type: "text" },
      { name: "og_image", label: "OG Image", type: "image", folder: "seo" },
      { name: "is_published", label: "Published", type: "boolean", default: true },
      SORT,
    ],
  },
  {
    key: "nav", label: "Navigation", table: "nav_items", icon: ListTree, reorder: true, group: "Content",
    orderBy: { column: "sort_order", ascending: true },
    columns: [{ name: "label", label: "Label" }, { name: "location", label: "Location", type: "badge" }, { name: "url", label: "URL" }, { name: "is_enabled", label: "On", type: "boolean" }],
    fields: [
      { name: "label", label: "Label", type: "text", required: true },
      { name: "label_ur", label: "Label (Urdu)", type: "text", rtl: true },
      { name: "url", label: "URL", type: "text", required: true },
      { name: "location", label: "Location", type: "select", options: [{ value: "header", label: "Header" }, { value: "footer", label: "Footer" }] },
      ENABLED, SORT,
    ],
  },
  // ---------- Menu ----------
  {
    key: "menu_categories", label: "Menu Categories", table: "menu_categories", icon: Tag, reorder: true, group: "Menu",
    orderBy: { column: "sort_order", ascending: true },
    columns: [{ name: "name", label: "Name" }, { name: "is_active", label: "Active", type: "boolean" }],
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "name_ur", label: "Urdu Name", type: "text", rtl: true },
      { name: "icon", label: "Icon (lucide name)", type: "text" },
      { name: "is_active", label: "Active", type: "boolean", default: true },
      SORT,
    ],
  },
  {
    key: "menu_items", label: "Menu Items", table: "menu_items", icon: UtensilsCrossed, reorder: true, group: "Menu",
    orderBy: { column: "sort_order", ascending: true }, searchable: ["name"],
    columns: [{ name: "image_url", label: "", type: "image" }, { name: "name", label: "Name" }, { name: "category", label: "Category", type: "badge" }, { name: "price", label: "Price" }, { name: "is_available", label: "Available", type: "boolean" }],
    fields: [
      { name: "name", label: "Dish Name", type: "text", required: true },
      { name: "name_ur", label: "Urdu Name", type: "text", rtl: true },
      { name: "category", label: "Category", type: "text", required: true },
      { name: "category_id", label: "Category (linked)", type: "select", optionsFrom: { table: "menu_categories", valueKey: "id", labelKey: "name" } },
      { name: "description", label: "Description", type: "textarea", fullWidth: true },
      { name: "description_ur", label: "Description (Urdu)", type: "textarea", rtl: true, fullWidth: true },
      { name: "price", label: "Price", type: "number", required: true },
      { name: "discount_price", label: "Discount Price", type: "number" },
      { name: "image_url", label: "Main Image", type: "image", folder: "menu" },
      { name: "prep_time", label: "Prep Time", type: "text" },
      { name: "spice_level", label: "Spice Level", type: "select", options: ["none", "mild", "medium", "hot"].map((v) => ({ value: v, label: v })) },
      { name: "season_tag", label: "Seasonal Tag (e.g. Ramzan)", type: "text" },
      { name: "available_from", label: "Available From", type: "date" },
      { name: "available_to", label: "Available To", type: "date" },
      { name: "is_featured", label: "Featured", type: "boolean" },
      { name: "is_popular", label: "Popular", type: "boolean" },
      { name: "is_available", label: "Available", type: "boolean", default: true },
      SORT,
    ],
  },
  // ---------- Gallery ----------
  {
    key: "gallery_categories", label: "Gallery Categories", table: "gallery_categories", icon: FolderOpen, reorder: true, group: "Gallery",
    orderBy: { column: "sort_order", ascending: true },
    columns: [{ name: "name", label: "Name" }],
    fields: [{ name: "name", label: "Name", type: "text", required: true }, SORT],
  },
  {
    key: "gallery", label: "Gallery Items", table: "gallery_images", icon: Images, reorder: true, group: "Gallery",
    orderBy: { column: "sort_order", ascending: true },
    columns: [{ name: "image_url", label: "", type: "image" }, { name: "title", label: "Title" }, { name: "category", label: "Category", type: "badge" }],
    fields: [
      { name: "image_url", label: "Image", type: "image", folder: "gallery", required: true },
      { name: "title", label: "Title", type: "text" },
      { name: "caption", label: "Caption", type: "text", fullWidth: true },
      { name: "alt_text", label: "Alt Text (SEO)", type: "text", fullWidth: true },
      { name: "category", label: "Category", type: "text" },
      { name: "media_type", label: "Type", type: "select", options: [{ value: "image", label: "Image" }, { value: "video", label: "Video" }] },
      { name: "video_url", label: "Video URL", type: "text", fullWidth: true },
      SORT,
    ],
  },
  // ---------- Sections content ----------
  {
    key: "feature_cards", label: "Why Choose Us", table: "feature_cards", icon: Sparkles, reorder: true, group: "Content",
    orderBy: { column: "sort_order", ascending: true },
    columns: [{ name: "title", label: "Title" }, { name: "icon", label: "Icon" }, { name: "is_enabled", label: "On", type: "boolean" }],
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "title_ur", label: "Title (Urdu)", type: "text", rtl: true },
      { name: "description", label: "Description", type: "textarea", fullWidth: true },
      { name: "icon", label: "Icon (lucide name)", type: "text" },
      { name: "image_url", label: "Image", type: "image", folder: "features" },
      ENABLED, SORT,
    ],
  },
  {
    key: "statistics", label: "Statistics", table: "statistics", icon: BarChart3, reorder: true, group: "Content",
    orderBy: { column: "sort_order", ascending: true },
    columns: [{ name: "label", label: "Label" }, { name: "value", label: "Value" }],
    fields: [
      { name: "label", label: "Label", type: "text", required: true },
      { name: "value", label: "Value", type: "text", required: true },
      { name: "icon", label: "Icon (lucide name)", type: "text" },
      SORT,
    ],
  },
  {
    key: "offers", label: "Offers & Promotions", table: "offers", icon: Tag, reorder: true, group: "Content",
    orderBy: { column: "sort_order", ascending: true },
    columns: [{ name: "title", label: "Title" }, { name: "is_active", label: "Active", type: "boolean" }],
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "title_ur", label: "Title (Urdu)", type: "text", rtl: true },
      { name: "description", label: "Description", type: "textarea", fullWidth: true },
      { name: "banner_image", label: "Banner", type: "image", folder: "offers" },
      { name: "start_date", label: "Start Date", type: "date" },
      { name: "end_date", label: "End Date", type: "date" },
      { name: "is_active", label: "Active", type: "boolean", default: true },
      SORT,
    ],
  },
  {
    key: "facilities", label: "Facilities", table: "facilities", icon: Building2, reorder: true, group: "Content",
    orderBy: { column: "sort_order", ascending: true },
    columns: [{ name: "title", label: "Title" }, { name: "is_enabled", label: "On", type: "boolean" }],
    fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "title_ur", label: "Title (Urdu)", type: "text", rtl: true },
      { name: "description", label: "Description", type: "textarea", fullWidth: true },
      { name: "icon", label: "Icon (lucide name)", type: "text" },
      ENABLED, SORT,
    ],
  },
  // ---------- Reviews ----------
  {
    key: "reviews", label: "Reviews", table: "reviews", icon: Star, group: "Content",
    orderBy: { column: "created_at", ascending: false },
    columns: [{ name: "customer_name", label: "Customer" }, { name: "rating", label: "Rating" }, { name: "is_approved", label: "Approved", type: "boolean" }, { name: "is_featured", label: "Featured", type: "boolean" }],
    fields: [
      { name: "customer_name", label: "Customer Name", type: "text", required: true },
      { name: "rating", label: "Rating (1-5)", type: "number", required: true },
      { name: "review_text", label: "Review", type: "textarea", fullWidth: true, required: true },
      { name: "is_approved", label: "Approved", type: "boolean" },
      { name: "is_featured", label: "Featured", type: "boolean" },
    ],
  },
  // ---------- SEO ----------
  {
    key: "seo", label: "SEO Settings", table: "seo_settings", icon: Search, group: "Setup",
    searchable: ["page_key"],
    columns: [{ name: "page_key", label: "Page" }, { name: "meta_title", label: "Title" }],
    fields: [
      { name: "page_key", label: "Page Key (home, menu, …)", type: "text", required: true },
      { name: "meta_title", label: "Meta Title", type: "text", fullWidth: true },
      { name: "meta_description", label: "Meta Description", type: "textarea", fullWidth: true },
      { name: "meta_keywords", label: "Keywords", type: "text", fullWidth: true },
      { name: "og_image", label: "OG Image", type: "image", folder: "seo" },
      { name: "canonical_url", label: "Canonical URL", type: "text", fullWidth: true },
    ],
  },
  // ---------- Media ----------
  {
    key: "media", label: "Media Library", table: "media_library", icon: ImageDown, group: "Setup",
    orderBy: { column: "created_at", ascending: false }, searchable: ["file_name", "folder"],
    columns: [{ name: "url", label: "", type: "image" }, { name: "file_name", label: "File" }, { name: "folder", label: "Folder", type: "badge" }],
    fields: [
      { name: "url", label: "File", type: "image", folder: "general", required: true },
      { name: "file_name", label: "Name", type: "text" },
      { name: "folder", label: "Folder", type: "text" },
      { name: "alt_text", label: "Alt Text", type: "text", fullWidth: true },
    ],
  },
];

export const SPECIAL_TABS = {
  dashboard: { key: "dashboard", label: "Dashboard", icon: LayoutDashboard, group: "Overview" },
  reservations: { key: "reservations", label: "Reservations", icon: CalendarDays, group: "Operations" },
  contact: { key: "contact", label: "Contact Inbox", icon: MailOpen, group: "Operations" },
  hours: { key: "hours", label: "Opening Hours", icon: Clock, group: "Setup" },
  roles: { key: "roles", label: "Team & Roles", icon: Users, group: "Setup" },
  audit: { key: "audit", label: "Audit Logs", icon: ScrollText, group: "Setup" },
  backup: { key: "backup", label: "Backup & Export", icon: ImageDown, group: "Setup" },
} as const;
