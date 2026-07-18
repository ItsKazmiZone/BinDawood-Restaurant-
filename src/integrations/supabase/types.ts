export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      audit_logs: {
        Row: {
          action: string
          created_at: string
          details: Json | null
          id: string
          module: string
          user_email: string | null
          user_id: string | null
        }
        Insert: {
          action: string
          created_at?: string
          details?: Json | null
          id?: string
          module: string
          user_email?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          details?: Json | null
          id?: string
          module?: string
          user_email?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      branches: {
        Row: {
          address: string | null
          city: string | null
          created_at: string
          id: string
          is_active: boolean
          is_default: boolean
          name: string
          name_ur: string | null
          phone: string | null
          sort_order: number
          updated_at: string
        }
        Insert: {
          address?: string | null
          city?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          is_default?: boolean
          name: string
          name_ur?: string | null
          phone?: string | null
          sort_order?: number
          updated_at?: string
        }
        Update: {
          address?: string | null
          city?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          is_default?: boolean
          name?: string
          name_ur?: string | null
          phone?: string | null
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      contact_submissions: {
        Row: {
          created_at: string
          email: string | null
          id: string
          internal_notes: string | null
          is_read: boolean
          message: string
          name: string
          phone: string | null
          reply: string | null
          status: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          internal_notes?: string | null
          is_read?: boolean
          message: string
          name: string
          phone?: string | null
          reply?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          internal_notes?: string | null
          is_read?: boolean
          message?: string
          name?: string
          phone?: string | null
          reply?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      facilities: {
        Row: {
          created_at: string
          description: string | null
          icon: string | null
          id: string
          is_enabled: boolean
          sort_order: number
          title: string
          title_ur: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          is_enabled?: boolean
          sort_order?: number
          title: string
          title_ur?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          is_enabled?: boolean
          sort_order?: number
          title?: string
          title_ur?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      feature_cards: {
        Row: {
          created_at: string
          description: string | null
          description_ur: string | null
          icon: string | null
          id: string
          image_url: string | null
          is_enabled: boolean
          sort_order: number
          title: string
          title_ur: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          description_ur?: string | null
          icon?: string | null
          id?: string
          image_url?: string | null
          is_enabled?: boolean
          sort_order?: number
          title: string
          title_ur?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          description_ur?: string | null
          icon?: string | null
          id?: string
          image_url?: string | null
          is_enabled?: boolean
          sort_order?: number
          title?: string
          title_ur?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      gallery_categories: {
        Row: {
          created_at: string
          id: string
          name: string
          slug: string | null
          sort_order: number
        }
        Insert: {
          created_at?: string
          id?: string
          name: string
          slug?: string | null
          sort_order?: number
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          slug?: string | null
          sort_order?: number
        }
        Relationships: []
      }
      gallery_images: {
        Row: {
          alt_text: string | null
          caption: string | null
          category: string
          created_at: string
          id: string
          image_url: string
          media_type: string
          sort_order: number
          title: string | null
          video_url: string | null
        }
        Insert: {
          alt_text?: string | null
          caption?: string | null
          category?: string
          created_at?: string
          id?: string
          image_url: string
          media_type?: string
          sort_order?: number
          title?: string | null
          video_url?: string | null
        }
        Update: {
          alt_text?: string | null
          caption?: string | null
          category?: string
          created_at?: string
          id?: string
          image_url?: string
          media_type?: string
          sort_order?: number
          title?: string | null
          video_url?: string | null
        }
        Relationships: []
      }
      homepage_sections: {
        Row: {
          config: Json
          created_at: string
          id: string
          image_url: string | null
          is_enabled: boolean
          section_type: string
          sort_order: number
          subtitle: string | null
          subtitle_ur: string | null
          title: string | null
          title_ur: string | null
          updated_at: string
        }
        Insert: {
          config?: Json
          created_at?: string
          id?: string
          image_url?: string | null
          is_enabled?: boolean
          section_type: string
          sort_order?: number
          subtitle?: string | null
          subtitle_ur?: string | null
          title?: string | null
          title_ur?: string | null
          updated_at?: string
        }
        Update: {
          config?: Json
          created_at?: string
          id?: string
          image_url?: string | null
          is_enabled?: boolean
          section_type?: string
          sort_order?: number
          subtitle?: string | null
          subtitle_ur?: string | null
          title?: string | null
          title_ur?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      media_library: {
        Row: {
          alt_text: string | null
          created_at: string
          created_by: string | null
          file_name: string | null
          file_size: number | null
          file_type: string | null
          folder: string | null
          id: string
          thumbnail_url: string | null
          url: string
        }
        Insert: {
          alt_text?: string | null
          created_at?: string
          created_by?: string | null
          file_name?: string | null
          file_size?: number | null
          file_type?: string | null
          folder?: string | null
          id?: string
          thumbnail_url?: string | null
          url: string
        }
        Update: {
          alt_text?: string | null
          created_at?: string
          created_by?: string | null
          file_name?: string | null
          file_size?: number | null
          file_type?: string | null
          folder?: string | null
          id?: string
          thumbnail_url?: string | null
          url?: string
        }
        Relationships: []
      }
      menu_categories: {
        Row: {
          created_at: string
          icon: string | null
          id: string
          is_active: boolean
          name: string
          name_ur: string | null
          slug: string | null
          sort_order: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          icon?: string | null
          id?: string
          is_active?: boolean
          name: string
          name_ur?: string | null
          slug?: string | null
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          icon?: string | null
          id?: string
          is_active?: boolean
          name?: string
          name_ur?: string | null
          slug?: string | null
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      menu_item_images: {
        Row: {
          alt_text: string | null
          created_at: string
          id: string
          image_url: string
          menu_item_id: string
          sort_order: number
        }
        Insert: {
          alt_text?: string | null
          created_at?: string
          id?: string
          image_url: string
          menu_item_id: string
          sort_order?: number
        }
        Update: {
          alt_text?: string | null
          created_at?: string
          id?: string
          image_url?: string
          menu_item_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "menu_item_images_menu_item_id_fkey"
            columns: ["menu_item_id"]
            isOneToOne: false
            referencedRelation: "menu_items"
            referencedColumns: ["id"]
          },
        ]
      }
      menu_items: {
        Row: {
          available_from: string | null
          available_to: string | null
          branch_id: string | null
          category: string
          category_id: string | null
          created_at: string
          description: string | null
          description_ur: string | null
          discount_price: number | null
          id: string
          image_url: string | null
          is_available: boolean
          is_featured: boolean
          is_popular: boolean
          name: string
          name_ur: string | null
          prep_time: string | null
          price: number
          season_tag: string | null
          sort_order: number
          spice_level: string | null
          updated_at: string
        }
        Insert: {
          available_from?: string | null
          available_to?: string | null
          branch_id?: string | null
          category: string
          category_id?: string | null
          created_at?: string
          description?: string | null
          description_ur?: string | null
          discount_price?: number | null
          id?: string
          image_url?: string | null
          is_available?: boolean
          is_featured?: boolean
          is_popular?: boolean
          name: string
          name_ur?: string | null
          prep_time?: string | null
          price?: number
          season_tag?: string | null
          sort_order?: number
          spice_level?: string | null
          updated_at?: string
        }
        Update: {
          available_from?: string | null
          available_to?: string | null
          branch_id?: string | null
          category?: string
          category_id?: string | null
          created_at?: string
          description?: string | null
          description_ur?: string | null
          discount_price?: number | null
          id?: string
          image_url?: string | null
          is_available?: boolean
          is_featured?: boolean
          is_popular?: boolean
          name?: string
          name_ur?: string | null
          prep_time?: string | null
          price?: number
          season_tag?: string | null
          sort_order?: number
          spice_level?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "menu_items_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "menu_items_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "menu_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      nav_items: {
        Row: {
          created_at: string
          id: string
          is_enabled: boolean
          label: string
          label_ur: string | null
          location: string
          parent_id: string | null
          sort_order: number
          updated_at: string
          url: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_enabled?: boolean
          label: string
          label_ur?: string | null
          location?: string
          parent_id?: string | null
          sort_order?: number
          updated_at?: string
          url: string
        }
        Update: {
          created_at?: string
          id?: string
          is_enabled?: boolean
          label?: string
          label_ur?: string | null
          location?: string
          parent_id?: string | null
          sort_order?: number
          updated_at?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "nav_items_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "nav_items"
            referencedColumns: ["id"]
          },
        ]
      }
      offers: {
        Row: {
          banner_image: string | null
          created_at: string
          description: string | null
          description_ur: string | null
          end_date: string | null
          id: string
          is_active: boolean
          sort_order: number
          start_date: string | null
          title: string
          title_ur: string | null
          updated_at: string
        }
        Insert: {
          banner_image?: string | null
          created_at?: string
          description?: string | null
          description_ur?: string | null
          end_date?: string | null
          id?: string
          is_active?: boolean
          sort_order?: number
          start_date?: string | null
          title: string
          title_ur?: string | null
          updated_at?: string
        }
        Update: {
          banner_image?: string | null
          created_at?: string
          description?: string | null
          description_ur?: string | null
          end_date?: string | null
          id?: string
          is_active?: boolean
          sort_order?: number
          start_date?: string | null
          title?: string
          title_ur?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      opening_hours: {
        Row: {
          close_time: string | null
          created_at: string
          day_of_week: number
          id: string
          is_closed: boolean
          open_time: string | null
          updated_at: string
        }
        Insert: {
          close_time?: string | null
          created_at?: string
          day_of_week: number
          id?: string
          is_closed?: boolean
          open_time?: string | null
          updated_at?: string
        }
        Update: {
          close_time?: string | null
          created_at?: string
          day_of_week?: number
          id?: string
          is_closed?: boolean
          open_time?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      pages: {
        Row: {
          content: Json
          created_at: string
          featured_image: string | null
          id: string
          is_published: boolean
          meta_description: string | null
          meta_keywords: string | null
          meta_title: string | null
          og_image: string | null
          slug: string
          sort_order: number
          title: string
          title_ur: string | null
          updated_at: string
        }
        Insert: {
          content?: Json
          created_at?: string
          featured_image?: string | null
          id?: string
          is_published?: boolean
          meta_description?: string | null
          meta_keywords?: string | null
          meta_title?: string | null
          og_image?: string | null
          slug: string
          sort_order?: number
          title: string
          title_ur?: string | null
          updated_at?: string
        }
        Update: {
          content?: Json
          created_at?: string
          featured_image?: string | null
          id?: string
          is_published?: boolean
          meta_description?: string | null
          meta_keywords?: string | null
          meta_title?: string | null
          og_image?: string | null
          slug?: string
          sort_order?: number
          title?: string
          title_ur?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      reservation_notes: {
        Row: {
          author_email: string | null
          author_id: string | null
          created_at: string
          id: string
          note: string
          reservation_id: string
        }
        Insert: {
          author_email?: string | null
          author_id?: string | null
          created_at?: string
          id?: string
          note: string
          reservation_id: string
        }
        Update: {
          author_email?: string | null
          author_id?: string | null
          created_at?: string
          id?: string
          note?: string
          reservation_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reservation_notes_reservation_id_fkey"
            columns: ["reservation_id"]
            isOneToOne: false
            referencedRelation: "reservations"
            referencedColumns: ["id"]
          },
        ]
      }
      reservation_status_history: {
        Row: {
          changed_by: string | null
          changed_by_email: string | null
          created_at: string
          id: string
          new_status: string | null
          old_status: string | null
          reservation_id: string
        }
        Insert: {
          changed_by?: string | null
          changed_by_email?: string | null
          created_at?: string
          id?: string
          new_status?: string | null
          old_status?: string | null
          reservation_id: string
        }
        Update: {
          changed_by?: string | null
          changed_by_email?: string | null
          created_at?: string
          id?: string
          new_status?: string | null
          old_status?: string | null
          reservation_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reservation_status_history_reservation_id_fkey"
            columns: ["reservation_id"]
            isOneToOne: false
            referencedRelation: "reservations"
            referencedColumns: ["id"]
          },
        ]
      }
      reservations: {
        Row: {
          assigned_email: string | null
          assigned_to: string | null
          created_at: string
          full_name: string
          guests: number
          id: string
          occasion: string | null
          phone: string
          reservation_date: string
          reservation_time: string
          special_request: string | null
          status: string
          updated_at: string
        }
        Insert: {
          assigned_email?: string | null
          assigned_to?: string | null
          created_at?: string
          full_name: string
          guests?: number
          id?: string
          occasion?: string | null
          phone: string
          reservation_date: string
          reservation_time: string
          special_request?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          assigned_email?: string | null
          assigned_to?: string | null
          created_at?: string
          full_name?: string
          guests?: number
          id?: string
          occasion?: string | null
          phone?: string
          reservation_date?: string
          reservation_time?: string
          special_request?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      restaurant_settings: {
        Row: {
          about: string | null
          about_ur: string | null
          accent_color: string | null
          address: string | null
          address_ur: string | null
          branch_id: string | null
          created_at: string
          description: string | null
          description_ur: string | null
          email: string | null
          facebook_url: string | null
          favicon_url: string | null
          hero_image_url: string | null
          id: string
          instagram_url: string | null
          logo_url: string | null
          maps_embed: string | null
          mission: string | null
          name: string
          name_ur: string | null
          phone: string | null
          phone_secondary: string | null
          primary_color: string | null
          secondary_color: string | null
          snapchat_url: string | null
          tagline: string | null
          tagline_ur: string | null
          tiktok_url: string | null
          twitter_url: string | null
          updated_at: string
          vision: string | null
          whatsapp: string | null
          youtube_url: string | null
        }
        Insert: {
          about?: string | null
          about_ur?: string | null
          accent_color?: string | null
          address?: string | null
          address_ur?: string | null
          branch_id?: string | null
          created_at?: string
          description?: string | null
          description_ur?: string | null
          email?: string | null
          facebook_url?: string | null
          favicon_url?: string | null
          hero_image_url?: string | null
          id?: string
          instagram_url?: string | null
          logo_url?: string | null
          maps_embed?: string | null
          mission?: string | null
          name?: string
          name_ur?: string | null
          phone?: string | null
          phone_secondary?: string | null
          primary_color?: string | null
          secondary_color?: string | null
          snapchat_url?: string | null
          tagline?: string | null
          tagline_ur?: string | null
          tiktok_url?: string | null
          twitter_url?: string | null
          updated_at?: string
          vision?: string | null
          whatsapp?: string | null
          youtube_url?: string | null
        }
        Update: {
          about?: string | null
          about_ur?: string | null
          accent_color?: string | null
          address?: string | null
          address_ur?: string | null
          branch_id?: string | null
          created_at?: string
          description?: string | null
          description_ur?: string | null
          email?: string | null
          facebook_url?: string | null
          favicon_url?: string | null
          hero_image_url?: string | null
          id?: string
          instagram_url?: string | null
          logo_url?: string | null
          maps_embed?: string | null
          mission?: string | null
          name?: string
          name_ur?: string | null
          phone?: string | null
          phone_secondary?: string | null
          primary_color?: string | null
          secondary_color?: string | null
          snapchat_url?: string | null
          tagline?: string | null
          tagline_ur?: string | null
          tiktok_url?: string | null
          twitter_url?: string | null
          updated_at?: string
          vision?: string | null
          whatsapp?: string | null
          youtube_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "restaurant_settings_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
        ]
      }
      reviews: {
        Row: {
          created_at: string
          customer_name: string
          id: string
          is_approved: boolean
          is_featured: boolean
          rating: number
          review_text: string
        }
        Insert: {
          created_at?: string
          customer_name: string
          id?: string
          is_approved?: boolean
          is_featured?: boolean
          rating?: number
          review_text: string
        }
        Update: {
          created_at?: string
          customer_name?: string
          id?: string
          is_approved?: boolean
          is_featured?: boolean
          rating?: number
          review_text?: string
        }
        Relationships: []
      }
      seo_settings: {
        Row: {
          canonical_url: string | null
          created_at: string
          id: string
          meta_description: string | null
          meta_keywords: string | null
          meta_title: string | null
          og_image: string | null
          page_key: string
          updated_at: string
        }
        Insert: {
          canonical_url?: string | null
          created_at?: string
          id?: string
          meta_description?: string | null
          meta_keywords?: string | null
          meta_title?: string | null
          og_image?: string | null
          page_key: string
          updated_at?: string
        }
        Update: {
          canonical_url?: string | null
          created_at?: string
          id?: string
          meta_description?: string | null
          meta_keywords?: string | null
          meta_title?: string | null
          og_image?: string | null
          page_key?: string
          updated_at?: string
        }
        Relationships: []
      }
      site_content: {
        Row: {
          key: string
          updated_at: string
          value: Json
        }
        Insert: {
          key: string
          updated_at?: string
          value?: Json
        }
        Update: {
          key?: string
          updated_at?: string
          value?: Json
        }
        Relationships: []
      }
      statistics: {
        Row: {
          created_at: string
          icon: string | null
          id: string
          label: string
          sort_order: number
          updated_at: string
          value: string
        }
        Insert: {
          created_at?: string
          icon?: string | null
          id?: string
          label: string
          sort_order?: number
          updated_at?: string
          value: string
        }
        Update: {
          created_at?: string
          icon?: string | null
          id?: string
          label?: string
          sort_order?: number
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      claim_first_admin: { Args: never; Returns: boolean }
      has_admin_access: { Args: { _user_id: string }; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user" | "manager" | "staff" | "operations_admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user", "manager", "staff", "operations_admin"],
    },
  },
} as const
