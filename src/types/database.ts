/**
 * Database contract for Supabase.
 *
 * This mirrors the SQL migrations in `supabase/migrations`. It is kept in
 * source control so server actions, route handlers and admin forms are typed
 * before a production project exists. Once the project is linked, regenerate
 * with:
 *
 *   npx supabase gen types typescript --linked > src/types/database.ts
 *
 * Regeneration is preferred over hand editing as the schema evolves.
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type ProfileRole = "admin" | "customer";
export type ProductAvailability = "in_stock" | "out_of_stock" | "preorder";
export type EnquiryStatus =
  | "new"
  | "contacted"
  | "order_confirmed"
  | "completed"
  | "cancelled"
  | "in_progress"
  | "resolved"
  | "archived";
export type EnquirySource = "contact_form" | "whatsapp" | "product_page";

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string | null;
          full_name: string | null;
          avatar_url: string | null;
          phone: string | null;
          role: ProfileRole;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email?: string | null;
          full_name?: string | null;
          avatar_url?: string | null;
          phone?: string | null;
          role?: ProfileRole;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string | null;
          full_name?: string | null;
          avatar_url?: string | null;
          phone?: string | null;
          role?: ProfileRole;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string | null;
          image_url: string | null;
          sort_order: number;
          is_published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string | null;
          image_url?: string | null;
          sort_order?: number;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string | null;
          image_url?: string | null;
          sort_order?: number;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      products: {
        Row: {
          id: string;
          category_id: string | null;
          name: string;
          slug: string;
          short_description: string;
          description: string;
          price: number;
          discounted_price: number | null;
          ingredients: string[];
          specifications: Json;
          usage_instructions: string | null;
          net_quantity: string | null;
          manufacturer_information: string | null;
          availability: ProductAvailability;
          is_featured: boolean;
          is_published: boolean;
          sort_order: number;
          primary_image_url: string | null;
          seo_title: string | null;
          seo_description: string | null;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          category_id?: string | null;
          name: string;
          slug: string;
          short_description: string;
          description: string;
          price: number;
          discounted_price?: number | null;
          ingredients?: string[];
          specifications?: Json;
          usage_instructions?: string | null;
          net_quantity?: string | null;
          manufacturer_information?: string | null;
          availability?: ProductAvailability;
          is_featured?: boolean;
          is_published?: boolean;
          sort_order?: number;
          primary_image_url?: string | null;
          seo_title?: string | null;
          seo_description?: string | null;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          category_id?: string | null;
          name?: string;
          slug?: string;
          short_description?: string;
          description?: string;
          price?: number;
          discounted_price?: number | null;
          ingredients?: string[];
          specifications?: Json;
          usage_instructions?: string | null;
          net_quantity?: string | null;
          manufacturer_information?: string | null;
          availability?: ProductAvailability;
          is_featured?: boolean;
          is_published?: boolean;
          sort_order?: number;
          primary_image_url?: string | null;
          seo_title?: string | null;
          seo_description?: string | null;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "products_created_by_fkey";
            columns: ["created_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      product_images: {
        Row: {
          id: string;
          product_id: string;
          cloudinary_public_id: string;
          secure_url: string;
          alt_text: string;
          width: number | null;
          height: number | null;
          sort_order: number;
          is_primary: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          product_id: string;
          cloudinary_public_id: string;
          secure_url: string;
          alt_text: string;
          width?: number | null;
          height?: number | null;
          sort_order?: number;
          is_primary?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          product_id?: string;
          cloudinary_public_id?: string;
          secure_url?: string;
          alt_text?: string;
          width?: number | null;
          height?: number | null;
          sort_order?: number;
          is_primary?: boolean;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "product_images_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          },
        ];
      };
      enquiries: {
        Row: {
          id: string;
          name: string;
          email: string | null;
          phone: string | null;
          product_id: string | null;
          message: string;
          source: EnquirySource;
          status: EnquiryStatus;
          admin_notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email?: string | null;
          phone?: string | null;
          product_id?: string | null;
          message: string;
          source?: EnquirySource;
          status?: EnquiryStatus;
          admin_notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string | null;
          phone?: string | null;
          product_id?: string | null;
          message?: string;
          source?: EnquirySource;
          status?: EnquiryStatus;
          admin_notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "enquiries_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          },
        ];
      };
      website_content: {
        Row: {
          id: string;
          key: string;
          section: string;
          label: string | null;
          content: Json;
          is_published: boolean;
          updated_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          key: string;
          section: string;
          label?: string | null;
          content?: Json;
          is_published?: boolean;
          updated_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          key?: string;
          section?: string;
          label?: string | null;
          content?: Json;
          is_published?: boolean;
          updated_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "website_content_updated_by_fkey";
            columns: ["updated_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      testimonials: {
        Row: {
          id: string;
          customer_name: string;
          location: string | null;
          rating: number;
          quote: string;
          product_id: string | null;
          is_featured: boolean;
          is_published: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          customer_name: string;
          location?: string | null;
          rating: number;
          quote: string;
          product_id?: string | null;
          is_featured?: boolean;
          is_published?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          customer_name?: string;
          location?: string | null;
          rating?: number;
          quote?: string;
          product_id?: string | null;
          is_featured?: boolean;
          is_published?: boolean;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "testimonials_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          },
        ];
      };
      offers: {
        Row: {
          id: string;
          title: string;
          slug: string;
          description: string;
          discount_percentage: number | null;
          promo_price: number | null;
          banner_url: string | null;
          banner_public_id: string | null;
          starts_at: string;
          ends_at: string | null;
          is_active: boolean;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          description?: string;
          discount_percentage?: number | null;
          promo_price?: number | null;
          banner_url?: string | null;
          banner_public_id?: string | null;
          starts_at?: string;
          ends_at?: string | null;
          is_active?: boolean;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          slug?: string;
          description?: string;
          discount_percentage?: number | null;
          promo_price?: number | null;
          banner_url?: string | null;
          banner_public_id?: string | null;
          starts_at?: string;
          ends_at?: string | null;
          is_active?: boolean;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "offers_created_by_fkey";
            columns: ["created_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      offer_products: {
        Row: {
          offer_id: string;
          product_id: string;
          promo_price: number | null;
        };
        Insert: {
          offer_id: string;
          product_id: string;
          promo_price?: number | null;
        };
        Update: {
          offer_id?: string;
          product_id?: string;
          promo_price?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: "offer_products_offer_id_fkey";
            columns: ["offer_id"];
            isOneToOne: false;
            referencedRelation: "offers";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "offer_products_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          },
        ];
      };
      business_settings: {
        Row: {
          id: string;
          business_name: string;
          logo_url: string;
          logo_public_id: string | null;
          phone: string;
          email: string;
          address: string;
          whatsapp_number: string;
          website_url: string;
          social_links: Json;
          updated_by: string | null;
          updated_at: string;
        };
        Insert: {
          id?: string;
          business_name?: string;
          logo_url?: string;
          logo_public_id?: string | null;
          phone?: string;
          email?: string;
          address?: string;
          whatsapp_number?: string;
          website_url?: string;
          social_links?: Json;
          updated_by?: string | null;
          updated_at?: string;
        };
        Update: {
          id?: string;
          business_name?: string;
          logo_url?: string;
          logo_public_id?: string | null;
          phone?: string;
          email?: string;
          address?: string;
          whatsapp_number?: string;
          website_url?: string;
          social_links?: Json;
          updated_by?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "business_settings_updated_by_fkey";
            columns: ["updated_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      admin_activity_logs: {
        Row: {
          id: number;
          actor_id: string | null;
          action: string;
          entity_type: string;
          entity_id: string | null;
          metadata: Json;
          created_at: string;
        };
        Insert: {
          id?: number;
          actor_id?: string | null;
          action: string;
          entity_type: string;
          entity_id?: string | null;
          metadata?: Json;
          created_at?: string;
        };
        Update: {
          id?: number;
          actor_id?: string | null;
          action?: string;
          entity_type?: string;
          entity_id?: string | null;
          metadata?: Json;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "admin_activity_logs_actor_id_fkey";
            columns: ["actor_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: {
      is_admin: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
    };
    Enums: {
      profile_role: ProfileRole;
      product_availability: ProductAvailability;
      enquiry_status: EnquiryStatus;
      enquiry_source: EnquirySource;
    };
    CompositeTypes: Record<string, never>;
  };
};

export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"];
export type TablesInsert<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"];
export type TablesUpdate<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"];
export type Enums<T extends keyof Database["public"]["Enums"]> =
  Database["public"]["Enums"][T];
