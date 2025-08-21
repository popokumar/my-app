import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Package, 
  Truck, 
  CheckCircle, 
  XCircle, 
  Clock,
  Eye,
  RotateCcw,
  Download,
  FileText,
  MapPin
} from 'lucide-react';
import { Order } from '@/types';
import { toast } from 'sonner';

const OrdersPage = () => {
  const { user } = useAuth();
  console.log('📦 OrdersPage rendering for user:', user?.email);

  // Mock orders data with tracking information
  const [orders] = useState<Order[]>([
    {
      id: 'ORD-2024-001',
      userId: user?.id || '',
      items: [
        {
          id: '1',
          productId: '1',
          product: {
            id: '1',
            name: 'Michelin Energy XM2+',
            description: 'Advanced tire compound for superior fuel efficiency',
            price: 8999,
            category: 'car',
            brand: 'Michelin',
            images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&fm=jpg&q=80'],
            stock: 45,
            rating: 4.8,
            reviewCount: 2453,
            features: ['185/65 R15'],
            createdAt: '2024-01-15',
            updatedAt: '2024-01-20'
          },
          quantity: 1,
          price: 8999
        }
      ],
      totalAmount: 9899,
      status: 'delivered',
      shippingAddress: {
        id: '1',
        userId: user?.id || '',
        title: 'Home',
        street: '123 Main Street',
        city: 'Kozhikode',
        state: 'Kerala',
        zipCode: '673001',
        country: 'India',
        isDefault: true
      },
      paymentMethod: 'stripe',
      paymentStatus: 'paid',
      createdAt: '2024-01-15T10:30:00Z',
      updatedAt: '2024-01-20T14:45:00Z',
      trackingNumber: 'MT2024001'
    },
    {
      id: 'ORD-2024-002',
      userId: user?.id || '',
      items: [
        {
          id: '2',
          productId: '2',
          product: {
            id: '2',
            name: 'Bridgestone Turanza T001',
            description: 'Premium touring tire with excellent comfort',
            price: 12999,
            category: 'car',
            brand: 'Bridgestone',
            images: ['https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&h=400&fit=crop&fm=jpg&q=80'],
            stock: 32,
            rating: 4.6,
            reviewCount: 1876,
            features: ['205/55 R16'],
            createdAt: '2024-01-10',
            updatedAt: '2024-01-18'
          },
          quantity: 2,
          price: 12999
        }
      ],
      totalAmount: 27097,
      status: 'shipped',
      shippingAddress: {
        id: '1',
        userId: user?.id || '',
        title: 'Home',
        street: '123 Main Street',
        city: 'Kozhikode',
        state: 'Kerala',
        zipCode: '673001',
        country: 'India',
        isDefault: true
      },
      paymentMethod: 'cod',
      paymentStatus: 'pending',
      createdAt: '2024-01-22T15:20:00Z',
      updatedAt: '2024-01-24T09:15:00Z',
      trackingNumber: 'MT2024002'
    },
    {
      id: 'ORD-2024-003',
      userId: user?.id || '',
      items: [
        {
          id: '3',
          productId: '3',
          product: {
            id: '3',
            name: 'Apollo Alnac 4G',
            description: 'Reliable performance tire with excellent grip',
            price: 6999,
            category: 'car',
            brand: 'Apollo',
            images: ['https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=400&fit=crop&fm=jpg&q=80'],
            stock: 78,
            rating: 4.9,
            reviewCount: 987,
            features: ['175/65 R14'],
            createdAt: '2024-01-05',
            updatedAt: '2024-01-15'
          },
          quantity: 1,
          price: 6999
        }
      ],
      totalAmount: 7699,
      status: 'processing',
      shippingAddress: {
        id: '2',
        userId: user?.id || '',
        title: 'Office',
        street: '456 Business Ave',
        city: 'Kochi',
        state: 'Kerala',
        zipCode: '682001',
        country: 'India',
        isDefault: false
      },
      paymentMethod: 'stripe',
      paymentStatus: 'paid',
      createdAt: '2024-01-25T12:00:00Z',
      updatedAt: '2024-01-25T12:00:00Z',
      trackingNumber: 'MT2024003'
    }
  ]);

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4" />;
      case 'processing':
        return <Package className="h-4 w-4" />;
      case 'shipped':
        return <Truck className="h-4 w-4" />;
      case 'delivered':
        return <CheckCircle className="h-4 w-4" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'secondary';
      case 'processing':
        return 'default';
      case 'shipped':
        return 'default';
      case 'delivered':
        return 'default';
      case 'cancelled':
        return 'destructive';
      default:
        return 'secondary';
    }
  };

  const filterOrdersByStatus = (status?: Order['status']) => {
    if (!status) return orders;
    return orders.filter(order => order.status === status);
  };

  const handleDownloadInvoice = (orderId: string) => {
    console.log('📄 Downloading invoice for order:', orderId);
    
    // Create a simple invoice content
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    const invoiceContent = `
MALABAR TYRES - INVOICE
========================

Order ID: ${order.id}
Date: ${new Date(order.createdAt).toLocaleDateString()}
Customer: ${user?.name}
Email: ${user?.email}

Items:
${order.items.map(item => `- ${item.product.name} (₹${item.price}) x ${item.quantity} = ₹${item.price * item.quantity}`).join('\n')}

Total Amount: ₹${order.totalAmount}
Payment Method: ${order.paymentMethod.toUpperCase()}
Status: ${order.status.toUpperCase()}

Shipping Address:
${order.shippingAddress.street}
${order.shippingAddress.city}, ${order.shippingAddress.state} - ${order.shippingAddress.zipCode}

Thank you for choosing Malabar Tyres!
Contact: +91 9876543210
Email: support@malabartyres.com
    `;

    // Create and download the invoice as a text file
    const blob = new Blob([invoiceContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Invoice-${orderId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast.success('Invoice downloaded successfully');
  };

  const handleTrackOrder = (trackingNumber: string) => {
    console.log('🚚 Tracking order:', trackingNumber);
    toast.info(`Tracking order: ${trackingNumber}`);
  };

  const getTrackingSteps = (status: Order['status']) => {
    const steps = [
      { label: 'Order Placed', completed: true },
      { label: 'Processing', completed: status !== 'pending' },
      { label: 'Shipped', completed: status === 'shipped' || status === 'delivered' },
      { label: 'Delivered', completed: status === 'delivered' }
    ];
    return steps;
  };

  const OrderCard = ({ order }: { order: Order }) => (
    <Card key={order.id} className="backdrop-blur-lg bg-white/40 border-white/30 shadow-2xl rounded-3xl overflow-hidden hover:bg-white/50 transition-all duration-500">
      <CardHeader className="pb-4 bg-gradient-to-r from-slate-50/80 to-slate-100/80 backdrop-blur-lg">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg flex items-center space-x-2">
              <span>Order {order.id}</span>
              <Badge 
                variant={getStatusColor(order.status)}
                className="flex items-center space-x-1 rounded-full"
              >
                {getStatusIcon(order.status)}
                <span className="capitalize">{order.status}</span>
              </Badge>
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Placed on {new Date(order.createdAt).toLocaleDateString('en-IN')}
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">₹{order.totalAmount.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground capitalize">
              {order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod}
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6 p-6">
        {/* Order Items */}
        <div className="space-y-3">
          <h4 className="font-semibold text-sm">Items Ordered</h4>
          {order.items.map(item => (
            <div key={item.id} className="flex items-center space-x-3 p-3 bg-white/40 backdrop-blur-md rounded-xl shadow-lg">
              <img
                src={item.product.images[0]}
                alt={item.product.name}
                className="w-12 h-12 object-cover rounded-lg"
              />
              <div className="flex-1">
                <Link
                  to={`/product/${item.product.id}`}
                  className="font-medium hover:text-primary transition-colors line-clamp-1 text-sm"
                >
                  {item.product.name}
                </Link>
                <div className="text-xs text-muted-foreground">
                  {item.product.features[0]} • Quantity: {item.quantity}
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-sm">₹{(item.price * item.quantity).toLocaleString()}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Tracking Progress */}
        <div className="space-y-3">
          <h4 className="font-semibold text-sm">Order Progress</h4>
          <div className="flex items-center justify-between">
            {getTrackingSteps(order.status).map((step, index) => (
              <div key={index} className="flex flex-col items-center flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                  step.completed 
                    ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg' 
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {index + 1}
                </div>
                <span className={`text-xs mt-1 text-center ${
                  step.completed ? 'text-green-600 font-medium' : 'text-gray-500'
                }`}>
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Shipping Address */}
        <div className="space-y-2">
          <h4 className="font-semibold text-sm flex items-center">
            <MapPin className="h-4 w-4 mr-2" />
            Delivery Address
          </h4>
          <div className="text-sm text-muted-foreground bg-white/40 backdrop-blur-md p-3 rounded-xl shadow-lg">
            <div className="font-medium">{order.shippingAddress.title}</div>
            <div>{order.shippingAddress.street}</div>
            <div>{order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.zipCode}</div>
          </div>
        </div>

        {/* Tracking Number */}
        {order.trackingNumber && (
          <div className="bg-blue-50 p-3 rounded-xl backdrop-blur-md shadow-lg border border-blue-200">
            <div className="text-sm">
              <span className="font-medium">Tracking ID: </span>
              <span className="font-mono text-blue-600">{order.trackingNumber}</span>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap gap-2 pt-2">
          <Button variant="outline" size="sm" onClick={() => handleDownloadInvoice(order.id)} className="backdrop-blur-md bg-white/50 border-white/40 rounded-full shadow-lg hover:bg-white/70">
            <Download className="h-4 w-4 mr-2" />
            Download Invoice
          </Button>
          
          {order.trackingNumber && (
            <Button variant="outline" size="sm" onClick={() => handleTrackOrder(order.trackingNumber!)} className="backdrop-blur-md bg-white/50 border-white/40 rounded-full shadow-lg hover:bg-white/70">
              <Truck className="h-4 w-4 mr-2" />
              Track Package
            </Button>
          )}

          <Button variant="outline" size="sm" className="backdrop-blur-md bg-white/50 border-white/40 rounded-full shadow-lg hover:bg-white/70">
            <Eye className="h-4 w-4 mr-2" />
            View Details
          </Button>

          {order.status === 'delivered' && (
            <Button variant="outline" size="sm" className="backdrop-blur-md bg-white/50 border-white/40 rounded-full shadow-lg hover:bg-white/70">
              <RotateCcw className="h-4 w-4 mr-2" />
              Return Item
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );

  if (!user) {
    return (
      <div className="container-fluid py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Please log in to view your orders</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50/50 to-slate-100/50 backdrop-blur-lg">
      <div className="container-fluid py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">My Orders</h1>
            <p className="text-muted-foreground text-lg">Track and manage your tire orders</p>
          </div>
          <Button asChild className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-full shadow-lg backdrop-blur-sm">
            <Link to="/shop">
              <Package className="h-4 w-4 mr-2" />
              Shop More
            </Link>
          </Button>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-6 backdrop-blur-lg bg-white/50 border-white/30 rounded-3xl shadow-xl">
            <TabsTrigger value="all" className="rounded-2xl">All ({orders.length})</TabsTrigger>
            <TabsTrigger value="pending" className="rounded-2xl">Pending ({filterOrdersByStatus('pending').length})</TabsTrigger>
            <TabsTrigger value="processing" className="rounded-2xl">Processing ({filterOrdersByStatus('processing').length})</TabsTrigger>
            <TabsTrigger value="shipped" className="rounded-2xl">Shipped ({filterOrdersByStatus('shipped').length})</TabsTrigger>
            <TabsTrigger value="delivered" className="rounded-2xl">Delivered ({filterOrdersByStatus('delivered').length})</TabsTrigger>
            <TabsTrigger value="cancelled" className="rounded-2xl">Cancelled ({filterOrdersByStatus('cancelled').length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-6">
            <div className="space-y-6">
              {orders.length > 0 ? (
                orders.map(order => <OrderCard key={order.id} order={order} />)
              ) : (
                <div className="text-center py-12">
                  <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No orders found</h3>
                  <p className="text-muted-foreground mb-4">
                    You haven't placed any orders yet.
                  </p>
                  <Button asChild className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-full shadow-lg backdrop-blur-sm">
                    <Link to="/shop">Start Shopping</Link>
                  </Button>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Other tab contents would filter by status */}
          {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map(status => (
            <TabsContent key={status} value={status} className="mt-6">
              <div className="space-y-6">
                {filterOrdersByStatus(status as Order['status']).map(order => 
                  <OrderCard key={order.id} order={order} />
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
};

export default OrdersPage;