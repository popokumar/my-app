import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { 
  Plus, 
  Edit2, 
  Trash2, 
  Eye,
  Search,
  Filter,
  Package,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  Upload,
  Save
} from 'lucide-react';
import { Product } from '@/types';
import { toast } from 'sonner';

const AdminProducts = () => {
  console.log('📦 AdminProducts rendering');

  // Mock products data with tire-specific content
  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Michelin Energy XM2+',
      description: 'Advanced tire compound for superior fuel efficiency and extended tire life',
      price: 8999,
      originalPrice: 10499,
      category: 'car',
      brand: 'Michelin',
      images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&fm=jpg&q=80'],
      stock: 45,
      rating: 4.8,
      reviewCount: 2453,
      features: ['185/65 R15', 'Fuel Efficient', 'Long Lasting', 'Wet Grip A'],
      specifications: {
        'Tire Size': '185/65 R15',
        'Load Index': '88',
        'Speed Rating': 'H (210 km/h)',
        'Tread Pattern': 'Symmetric',
        'Sidewall': 'Blackwall',
        'Rim Size': '15 inch'
      },
      createdAt: '2024-01-15',
      updatedAt: '2024-01-20'
    },
    {
      id: '2',
      name: 'Bridgestone Turanza T001',
      description: 'Premium touring tire with excellent comfort and handling',
      price: 12999,
      originalPrice: 14999,
      category: 'car',
      brand: 'Bridgestone',
      images: ['https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&h=400&fit=crop&fm=jpg&q=80'],
      stock: 32,
      rating: 4.6,
      reviewCount: 1876,
      features: ['205/55 R16', 'Comfort', 'Low Noise', 'All Season'],
      specifications: {
        'Tire Size': '205/55 R16',
        'Load Index': '91',
        'Speed Rating': 'V (240 km/h)',
        'Tread Pattern': 'Asymmetric',
        'Sidewall': 'Blackwall',
        'Rim Size': '16 inch'
      },
      createdAt: '2024-01-10',
      updatedAt: '2024-01-18'
    },
    {
      id: '3',
      name: 'Apollo Alnac 4G',
      description: 'Reliable performance tire with excellent grip and durability',
      price: 6999,
      category: 'car',
      brand: 'Apollo',
      images: ['https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=400&fit=crop&fm=jpg&q=80'],
      stock: 0,
      rating: 4.9,
      reviewCount: 987,
      features: ['175/65 R14', 'Superior Grip', 'Durable', 'Value for Money'],
      specifications: {
        'Tire Size': '175/65 R14',
        'Load Index': '82',
        'Speed Rating': 'T (190 km/h)',
        'Tread Pattern': 'Symmetric',
        'Sidewall': 'Blackwall',
        'Rim Size': '14 inch'
      },
      createdAt: '2024-01-05',
      updatedAt: '2024-01-15'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [stockFilter, setStockFilter] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    originalPrice: '',
    category: '',
    brand: '',
    stock: '',
    features: [''],
    imageUrl: '',
    tireSize: '',
    speedRating: '',
    loadIndex: '',
    treadPattern: '',
    rimSize: ''
  });

  const categories = ['car', 'bike', 'truck', 'suv'];
  const brands = ['Michelin', 'Bridgestone', 'Apollo', 'Continental', 'JK Tyre', 'Goodyear', 'Pirelli', 'MRF', 'Yokohama', 'CEAT'];
  const speedRatings = ['S (180 km/h)', 'T (190 km/h)', 'H (210 km/h)', 'V (240 km/h)', 'W (270 km/h)'];
  const treadPatterns = ['Symmetric', 'Asymmetric', 'Directional'];
  const rimSizes = ['13 inch', '14 inch', '15 inch', '16 inch', '17 inch', '18 inch', '19 inch', '20 inch'];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !categoryFilter || product.category === categoryFilter;
    const matchesStock = !stockFilter || 
                        (stockFilter === 'in-stock' && product.stock > 0) ||
                        (stockFilter === 'low-stock' && product.stock > 0 && product.stock <= 10) ||
                        (stockFilter === 'out-of-stock' && product.stock === 0);
    
    return matchesSearch && matchesCategory && matchesStock;
  });

  const handleAddProduct = () => {
    console.log('➕ Adding new product:', newProduct);
    
    if (!newProduct.name || !newProduct.price || !newProduct.category) {
      toast.error('Please fill in required fields');
      return;
    }

    const product: Product = {
      id: Date.now().toString(),
      name: newProduct.name,
      description: newProduct.description,
      price: parseFloat(newProduct.price),
      originalPrice: newProduct.originalPrice ? parseFloat(newProduct.originalPrice) : undefined,
      category: newProduct.category,
      brand: newProduct.brand,
      images: newProduct.imageUrl ? [newProduct.imageUrl] : ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop&fm=jpg&q=80'],
      stock: parseInt(newProduct.stock) || 0,
      rating: 0,
      reviewCount: 0,
      features: newProduct.features.filter(f => f.trim() !== ''),
      specifications: {
        'Tire Size': newProduct.tireSize,
        'Load Index': newProduct.loadIndex,
        'Speed Rating': newProduct.speedRating,
        'Tread Pattern': newProduct.treadPattern,
        'Rim Size': newProduct.rimSize
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setProducts(prev => [...prev, product]);
    resetForm();
    setShowAddForm(false);
    toast.success('Product added successfully');
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setNewProduct({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      originalPrice: product.originalPrice?.toString() || '',
      category: product.category,
      brand: product.brand,
      stock: product.stock.toString(),
      features: product.features.length > 0 ? product.features : [''],
      imageUrl: product.images[0] || '',
      tireSize: product.specifications?.['Tire Size'] || '',
      speedRating: product.specifications?.['Speed Rating'] || '',
      loadIndex: product.specifications?.['Load Index'] || '',
      treadPattern: product.specifications?.['Tread Pattern'] || '',
      rimSize: product.specifications?.['Rim Size'] || ''
    });
  };

  const handleUpdateProduct = () => {
    if (!editingProduct) return;
    
    console.log('📝 Updating product:', editingProduct.id);
    
    const updatedProduct: Product = {
      ...editingProduct,
      name: newProduct.name,
      description: newProduct.description,
      price: parseFloat(newProduct.price),
      originalPrice: newProduct.originalPrice ? parseFloat(newProduct.originalPrice) : undefined,
      category: newProduct.category,
      brand: newProduct.brand,
      stock: parseInt(newProduct.stock) || 0,
      features: newProduct.features.filter(f => f.trim() !== ''),
      images: newProduct.imageUrl ? [newProduct.imageUrl] : editingProduct.images,
      specifications: {
        'Tire Size': newProduct.tireSize,
        'Load Index': newProduct.loadIndex,
        'Speed Rating': newProduct.speedRating,
        'Tread Pattern': newProduct.treadPattern,
        'Rim Size': newProduct.rimSize
      },
      updatedAt: new Date().toISOString()
    };

    setProducts(prev => prev.map(p => p.id === editingProduct.id ? updatedProduct : p));
    setEditingProduct(null);
    resetForm();
    toast.success('Product updated successfully');
  };

  const handleDeleteProduct = (id: string) => {
    console.log('🗑️ Deleting product:', id);
    setProducts(prev => prev.filter(p => p.id !== id));
    toast.success('Product deleted successfully');
  };

  const resetForm = () => {
    setNewProduct({
      name: '', description: '', price: '', originalPrice: '', category: '',
      brand: '', stock: '', features: [''], imageUrl: '', tireSize: '',
      speedRating: '', loadIndex: '', treadPattern: '', rimSize: ''
    });
  };

  const addFeatureField = () => {
    setNewProduct(prev => ({
      ...prev,
      features: [...prev.features, '']
    }));
  };

  const updateFeature = (index: number, value: string) => {
    setNewProduct(prev => ({
      ...prev,
      features: prev.features.map((f, i) => i === index ? value : f)
    }));
  };

  const removeFeature = (index: number) => {
    setNewProduct(prev => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index)
    }));
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // In a real app, you would upload to a service like AWS S3 or Cloudinary
      const imageUrl = URL.createObjectURL(file);
      setNewProduct(prev => ({ ...prev, imageUrl }));
      toast.success('Image uploaded successfully');
    }
  };

  const stats = {
    totalProducts: products.length,
    inStock: products.filter(p => p.stock > 0).length,
    lowStock: products.filter(p => p.stock > 0 && p.stock <= 10).length,
    outOfStock: products.filter(p => p.stock === 0).length,
    totalValue: products.reduce((sum, p) => sum + (p.price * p.stock), 0)
  };

  return (
    <div className="container-fluid py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Product Management</h1>
          <p className="text-muted-foreground">Manage your tire inventory and listings</p>
        </div>
        <Button onClick={() => setShowAddForm(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Product
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Products</p>
                <p className="text-2xl font-bold">{stats.totalProducts}</p>
              </div>
              <Package className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">In Stock</p>
                <p className="text-2xl font-bold text-green-600">{stats.inStock}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Low Stock</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.lowStock}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Out of Stock</p>
                <p className="text-2xl font-bold text-red-600">{stats.outOfStock}</p>
              </div>
              <Package className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Value</p>
                <p className="text-2xl font-bold">₹{stats.totalValue.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="products" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
        </TabsList>

        <TabsContent value="products" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search products..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Categories</SelectItem>
                    {categories.map(category => (
                      <SelectItem key={category} value={category} className="capitalize">
                        {category === 'car' ? 'Car Tires' : category === 'bike' ? 'Bike Tires' : category === 'truck' ? 'Truck Tires' : 'SUV Tires'}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={stockFilter} onValueChange={setStockFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="All Stock Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Stock Status</SelectItem>
                    <SelectItem value="in-stock">In Stock</SelectItem>
                    <SelectItem value="low-stock">Low Stock</SelectItem>
                    <SelectItem value="out-of-stock">Out of Stock</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Add/Edit Product Form */}
          {(showAddForm || editingProduct) && (
            <Card>
              <CardHeader>
                <CardTitle>
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Basic Product Info */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="productName">Product Name *</Label>
                    <Input
                      id="productName"
                      value={newProduct.name}
                      onChange={(e) => setNewProduct(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Enter product name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="brand">Brand *</Label>
                    <Select value={newProduct.brand} onValueChange={(value) => setNewProduct(prev => ({ ...prev, brand: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select brand" />
                      </SelectTrigger>
                      <SelectContent>
                        {brands.map(brand => (
                          <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={newProduct.description}
                    onChange={(e) => setNewProduct(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Enter product description"
                    rows={3}
                  />
                </div>

                {/* Pricing */}
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="price">Price (₹) *</Label>
                    <Input
                      id="price"
                      type="number"
                      value={newProduct.price}
                      onChange={(e) => setNewProduct(prev => ({ ...prev, price: e.target.value }))}
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <Label htmlFor="originalPrice">Original Price (₹)</Label>
                    <Input
                      id="originalPrice"
                      type="number"
                      value={newProduct.originalPrice}
                      onChange={(e) => setNewProduct(prev => ({ ...prev, originalPrice: e.target.value }))}
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <Label htmlFor="stock">Stock Quantity *</Label>
                    <Input
                      id="stock"
                      type="number"
                      value={newProduct.stock}
                      onChange={(e) => setNewProduct(prev => ({ ...prev, stock: e.target.value }))}
                      placeholder="0"
                    />
                  </div>
                </div>

                {/* Category */}
                <div>
                  <Label htmlFor="category">Category *</Label>
                  <Select value={newProduct.category} onValueChange={(value) => setNewProduct(prev => ({ ...prev, category: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(category => (
                        <SelectItem key={category} value={category} className="capitalize">
                          {category === 'car' ? 'Car Tires' : category === 'bike' ? 'Bike Tires' : category === 'truck' ? 'Truck Tires' : 'SUV Tires'}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Tire Specifications */}
                <div className="space-y-4">
                  <h4 className="font-semibold text-lg">Tire Specifications</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="tireSize">Tire Size</Label>
                      <Input
                        id="tireSize"
                        value={newProduct.tireSize}
                        onChange={(e) => setNewProduct(prev => ({ ...prev, tireSize: e.target.value }))}
                        placeholder="e.g., 185/65 R15"
                      />
                    </div>
                    <div>
                      <Label htmlFor="speedRating">Speed Rating</Label>
                      <Select value={newProduct.speedRating} onValueChange={(value) => setNewProduct(prev => ({ ...prev, speedRating: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select speed rating" />
                        </SelectTrigger>
                        <SelectContent>
                          {speedRatings.map(rating => (
                            <SelectItem key={rating} value={rating}>{rating}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="loadIndex">Load Index</Label>
                      <Input
                        id="loadIndex"
                        value={newProduct.loadIndex}
                        onChange={(e) => setNewProduct(prev => ({ ...prev, loadIndex: e.target.value }))}
                        placeholder="e.g., 88"
                      />
                    </div>
                    <div>
                      <Label htmlFor="treadPattern">Tread Pattern</Label>
                      <Select value={newProduct.treadPattern} onValueChange={(value) => setNewProduct(prev => ({ ...prev, treadPattern: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select tread pattern" />
                        </SelectTrigger>
                        <SelectContent>
                          {treadPatterns.map(pattern => (
                            <SelectItem key={pattern} value={pattern}>{pattern}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="rimSize">Rim Size</Label>
                      <Select value={newProduct.rimSize} onValueChange={(value) => setNewProduct(prev => ({ ...prev, rimSize: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select rim size" />
                        </SelectTrigger>
                        <SelectContent>
                          {rimSizes.map(size => (
                            <SelectItem key={size} value={size}>{size}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Image Upload */}
                <div>
                  <Label>Product Image</Label>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <Input
                        value={newProduct.imageUrl}
                        onChange={(e) => setNewProduct(prev => ({ ...prev, imageUrl: e.target.value }))}
                        placeholder="Enter image URL"
                        className="flex-1"
                      />
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-muted-foreground">or</span>
                        <Input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="w-auto"
                        />
                        <Upload className="h-4 w-4 text-muted-foreground" />
                      </div>
                    </div>
                    {newProduct.imageUrl && (
                      <div className="w-32 h-32 border rounded-lg overflow-hidden">
                        <img
                          src={newProduct.imageUrl}
                          alt="Preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <Label>Product Features</Label>
                  {newProduct.features.map((feature, index) => (
                    <div key={index} className="flex gap-2 mt-2">
                      <Input
                        value={feature}
                        onChange={(e) => updateFeature(index, e.target.value)}
                        placeholder={`Feature ${index + 1}`}
                      />
                      {newProduct.features.length > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={() => removeFeature(index)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addFeatureField}
                    className="mt-2"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Feature
                  </Button>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4">
                  <Button onClick={editingProduct ? handleUpdateProduct : handleAddProduct}>
                    <Save className="h-4 w-4 mr-2" />
                    {editingProduct ? 'Update Product' : 'Add Product'}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowAddForm(false);
                      setEditingProduct(null);
                      resetForm();
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Products List */}
          <div className="space-y-4">
            {filteredProducts.map(product => (
              <Card key={product.id}>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-lg">{product.name}</h3>
                          <p className="text-muted-foreground text-sm">{product.description}</p>
                          <div className="flex items-center space-x-4 mt-2">
                            <Badge variant="secondary" className="capitalize">
                              {product.category === 'car' ? 'Car Tires' : product.category === 'bike' ? 'Bike Tires' : product.category === 'truck' ? 'Truck Tires' : 'SUV Tires'}
                            </Badge>
                            <span className="text-sm text-muted-foreground">
                              Brand: {product.brand}
                            </span>
                            <span className="text-sm">
                              Rating: {product.rating} ({product.reviewCount} reviews)
                            </span>
                          </div>
                          <div className="flex items-center space-x-2 mt-2">
                            {product.features.slice(0, 3).map((feature, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {feature}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold">₹{product.price.toLocaleString()}</div>
                          {product.originalPrice && (
                            <div className="text-sm text-muted-foreground line-through">
                              ₹{product.originalPrice.toLocaleString()}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center space-x-4">
                          <Badge 
                            variant={product.stock > 10 ? 'default' : product.stock > 0 ? 'secondary' : 'destructive'}
                          >
                            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                          </Badge>
                          <span className="text-sm text-muted-foreground">
                            Created: {new Date(product.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleEditProduct(product)}>
                            <Edit2 className="h-4 w-4 mr-2" />
                            Edit
                          </Button>
                          <Button variant="destructive" size="sm" onClick={() => handleDeleteProduct(product.id)}>
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No products found</h3>
                <p className="text-muted-foreground">
                  {searchTerm || categoryFilter || stockFilter 
                    ? 'Try adjusting your search or filters'
                    : 'Start by adding your first product'
                  }
                </p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="categories" className="space-y-6">
          <Card>
            <CardContent className="p-6">
              <div className="text-center py-12">
                <Filter className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Category Management</h3>
                <p className="text-muted-foreground">
                  Category management interface would be implemented here
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminProducts;