import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';

interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  original_price: number | null;
  category_id: string | null;
  brand: string | null;
  images: string[];
  stock: number;
  rating: number;
  review_count: number;
  features: string[];
  specifications: Record<string, any>;
  created_at: string;
  updated_at: string;
  category?: {
    id: string;
    name: string;
  };
}

interface UseProductsOptions {
  category?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  brand?: string;
  limit?: number;
}

export const useProducts = (options: UseProductsOptions = {}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts();
  }, [options.category, options.search, options.minPrice, options.maxPrice, options.brand, options.limit]);

  const fetchProducts = async () => {
    try {
      console.log('🔍 Fetching products with options:', options);
      setLoading(true);
      setError(null);

      let query = supabase
        .from('products')
        .select(`
          *,
          category:categories(id, name)
        `);

      // Apply filters
      if (options.category) {
        query = query.eq('categories.name', options.category);
      }

      if (options.search) {
        query = query.or(`name.ilike.%${options.search}%, description.ilike.%${options.search}%, brand.ilike.%${options.search}%`);
      }

      if (options.minPrice) {
        query = query.gte('price', options.minPrice);
      }

      if (options.maxPrice) {
        query = query.lte('price', options.maxPrice);
      }

      if (options.brand) {
        query = query.eq('brand', options.brand);
      }

      if (options.limit) {
        query = query.limit(options.limit);
      }

      // Order by created_at desc
      query = query.order('created_at', { ascending: false });

      const { data, error } = await query;

      if (error) {
        throw error;
      }

      console.log('✅ Products fetched:', data?.length);
      setProducts(data || []);
    } catch (err: any) {
      console.error('❌ Error fetching products:', err);
      setError(err.message);
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const getProduct = async (id: string): Promise<Product | null> => {
    try {
      console.log('🔍 Fetching product:', id);

      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          category:categories(id, name)
        `)
        .eq('id', id)
        .single();

      if (error) {
        throw error;
      }

      console.log('✅ Product fetched:', data.name);
      return data;
    } catch (err: any) {
      console.error('❌ Error fetching product:', err);
      toast.error('Failed to load product');
      return null;
    }
  };

  return {
    products,
    loading,
    error,
    refetch: fetchProducts,
    getProduct
  };
};