import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

interface ContentItem {
  id: string;
  type: 'slider' | 'testimonial' | 'team_member' | 'menu_item';
  title: string | null;
  content: Record<string, any>;
  order_index: number;
  active: boolean;
  created_at: string;
  updated_at: string;
}

export const useContentManagement = (type?: ContentItem['type']) => {
  const { profile } = useAuth();
  const [content, setContent] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchContent();
  }, [type]);

  const fetchContent = async () => {
    try {
      console.log('📄 Fetching content:', type || 'all');
      setLoading(true);
      setError(null);

      let query = supabase
        .from('content_management')
        .select('*')
        .order('order_index', { ascending: true });

      if (type) {
        query = query.eq('type', type);
      }

      const { data, error } = await query;

      if (error) {
        throw error;
      }

      console.log('✅ Content fetched:', data?.length);
      setContent(data || []);
    } catch (err: any) {
      console.error('❌ Error fetching content:', err);
      setError(err.message);
      toast.error('Failed to load content');
    } finally {
      setLoading(false);
    }
  };

  const createContent = async (contentData: {
    type: ContentItem['type'];
    title?: string;
    content: Record<string, any>;
    active?: boolean;
  }) => {
    if (profile?.role !== 'admin') {
      toast.error('Admin access required');
      return null;
    }

    try {
      console.log('📄 Creating content:', contentData);

      const { data, error } = await supabase
        .from('content_management')
        .insert({
          ...contentData,
          order_index: content.length,
          active: contentData.active ?? true
        })
        .select()
        .single();

      if (error) {
        throw error;
      }

      console.log('✅ Content created successfully');
      toast.success('Content created successfully');
      
      await fetchContent();
      return data;
    } catch (err: any) {
      console.error('❌ Error creating content:', err);
      toast.error(err.message || 'Failed to create content');
      return null;
    }
  };

  const updateContent = async (id: string, updates: Partial<ContentItem>) => {
    if (profile?.role !== 'admin') {
      toast.error('Admin access required');
      return;
    }

    try {
      console.log('📝 Updating content:', id, updates);

      const { error } = await supabase
        .from('content_management')
        .update({
          ...updates,
          updated_at: new Date().toISOString()
        })
        .eq('id', id);

      if (error) {
        throw error;
      }

      console.log('✅ Content updated successfully');
      toast.success('Content updated successfully');
      
      await fetchContent();
    } catch (err: any) {
      console.error('❌ Error updating content:', err);
      toast.error(err.message || 'Failed to update content');
    }
  };

  const deleteContent = async (id: string) => {
    if (profile?.role !== 'admin') {
      toast.error('Admin access required');
      return;
    }

    try {
      console.log('🗑️ Deleting content:', id);

      const { error } = await supabase
        .from('content_management')
        .delete()
        .eq('id', id);

      if (error) {
        throw error;
      }

      console.log('✅ Content deleted successfully');
      toast.success('Content deleted successfully');
      
      await fetchContent();
    } catch (err: any) {
      console.error('❌ Error deleting content:', err);
      toast.error(err.message || 'Failed to delete content');
    }
  };

  return {
    content,
    loading,
    error,
    refetch: fetchContent,
    createContent,
    updateContent,
    deleteContent
  };
};