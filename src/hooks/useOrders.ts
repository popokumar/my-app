import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

interface OrderItem {
  id: string;
  product_id: string;
  quantity: number;
  price: number;
  size?: string;
  color?: string;
  product: {
    id: string;
    name: string;
    images: string[];
  };
}

interface Order {
  id: string;
  user_id: string;
  total_amount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  shipping_address: Record<string, any>;
  payment_method: 'cod' | 'stripe' | 'paypal' | null;
  payment_status: 'pending' | 'paid' | 'failed';
  tracking_number: string | null;
  created_at: string;
  updated_at: string;
  order_items: OrderItem[];
}

export const useOrders = () => {
  const { user, profile } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user]);

  const fetchOrders = async () => {
    if (!user) return;

    try {
      console.log('📦 Fetching orders for user:', user.email);
      setLoading(true);
      setError(null);

      let query = supabase
        .from('orders')
        .select(`
          *,
          order_items (
            *,
            product:products (
              id,
              name,
              images
            )
          )
        `)
        .order('created_at', { ascending: false });

      // If user is not admin, only fetch their orders
      if (profile?.role !== 'admin') {
        query = query.eq('user_id', user.id);
      }

      const { data, error } = await query;

      if (error) {
        throw error;
      }

      console.log('✅ Orders fetched:', data?.length);
      setOrders(data || []);
    } catch (err: any) {
      console.error('❌ Error fetching orders:', err);
      setError(err.message);
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const createOrder = async (orderData: {
    items: Array<{
      product_id: string;
      quantity: number;
      price: number;
      size?: string;
      color?: string;
    }>;
    shipping_address: Record<string, any>;
    payment_method: 'cod' | 'stripe' | 'paypal';
    total_amount: number;
  }) => {
    if (!user) {
      toast.error('Please log in to place an order');
      return null;
    }

    try {
      console.log('📦 Creating order:', orderData);

      // Create order
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          user_id: user.id,
          total_amount: orderData.total_amount,
          status: 'pending',
          shipping_address: orderData.shipping_address,
          payment_method: orderData.payment_method,
          payment_status: orderData.payment_method === 'cod' ? 'pending' : 'pending',
          tracking_number: `MT${Date.now()}`
        })
        .select()
        .single();

      if (orderError) {
        throw orderError;
      }

      // Create order items
      const orderItems = orderData.items.map(item => ({
        order_id: order.id,
        product_id: item.product_id,
        quantity: item.quantity,
        price: item.price,
        size: item.size,
        color: item.color
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);

      if (itemsError) {
        throw itemsError;
      }

      console.log('✅ Order created successfully:', order.id);
      toast.success('Order placed successfully!');
      
      // Refresh orders
      await fetchOrders();
      
      return order;
    } catch (err: any) {
      console.error('❌ Error creating order:', err);
      toast.error(err.message || 'Failed to place order');
      return null;
    }
  };

  const updateOrderStatus = async (orderId: string, status: Order['status']) => {
    try {
      console.log('📝 Updating order status:', orderId, status);

      const { error } = await supabase
        .from('orders')
        .update({ 
          status,
          updated_at: new Date().toISOString()
        })
        .eq('id', orderId);

      if (error) {
        throw error;
      }

      console.log('✅ Order status updated');
      toast.success(`Order status updated to ${status}`);
      
      // Refresh orders
      await fetchOrders();
    } catch (err: any) {
      console.error('❌ Error updating order status:', err);
      toast.error(err.message || 'Failed to update order status');
    }
  };

  return {
    orders,
    loading,
    error,
    refetch: fetchOrders,
    createOrder,
    updateOrderStatus
  };
};