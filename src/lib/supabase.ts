import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          name: string | null
          phone: string | null
          role: 'user' | 'admin'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          name?: string | null
          phone?: string | null
          role?: 'user' | 'admin'
        }
        Update: {
          name?: string | null
          phone?: string | null
          role?: 'user' | 'admin'
        }
      }
      products: {
        Row: {
          id: string
          name: string
          description: string | null
          price: number
          original_price: number | null
          category_id: string | null
          brand: string | null
          images: string[]
          stock: number
          rating: number
          review_count: number
          features: string[]
          specifications: Record<string, any>
          created_at: string
          updated_at: string
        }
        Insert: {
          name: string
          description?: string | null
          price: number
          original_price?: number | null
          category_id?: string | null
          brand?: string | null
          images?: string[]
          stock?: number
          rating?: number
          review_count?: number
          features?: string[]
          specifications?: Record<string, any>
        }
        Update: {
          name?: string
          description?: string | null
          price?: number
          original_price?: number | null
          category_id?: string | null
          brand?: string | null
          images?: string[]
          stock?: number
          rating?: number
          review_count?: number
          features?: string[]
          specifications?: Record<string, any>
        }
      }
      orders: {
        Row: {
          id: string
          user_id: string
          total_amount: number
          status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
          shipping_address: Record<string, any>
          payment_method: 'cod' | 'stripe' | 'paypal' | null
          payment_status: 'pending' | 'paid' | 'failed'
          tracking_number: string | null
          created_at: string
          updated_at: string
        }
      }
      categories: {
        Row: {
          id: string
          name: string
          description: string | null
          image: string | null
          parent_id: string | null
          created_at: string
        }
      }
      content_management: {
        Row: {
          id: string
          type: 'slider' | 'testimonial' | 'team_member' | 'menu_item'
          title: string | null
          content: Record<string, any>
          order_index: number
          active: boolean
          created_at: string
          updated_at: string
        }
      }
    }
  }
}