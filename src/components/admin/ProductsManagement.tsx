import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { 
  Plus, 
  Edit2, 
  Trash2, 
  Package,
  Save,
  Upload,
  Search,
  DollarSign,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';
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
}

interface Category {
  id: string;
  name: string;
  description: string | null;
}

const ProductsManagement = () => {
  const { profile } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    original_price: '',
    category_id: '',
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

  const brands = ['Michelin', 'Bridgestone', 'Apollo', 'Continental', 'JK Tyre', 'Goodyear', 'Pirelli', 'MRF', 'Yokohama', 'CEAT'];
  const speedRatings = ['S (180 km/h)', 'T (190 km/h)', 'H (210 km/h)', 'V (240 km/h)', 'W (270 km/h)'];
  const treadPatterns = ['Symmetric', 'Asymmetric', 'Directional'];
  const rimSizes = ['13 inch', '14 inch', '15 inch', '16 inch', '17 inch', '18 inch', '19 inch', '20 inch'];

  useEffect(() => {
    if (profile?.role === 'admin') {
      fetchProducts();
      fetchCategories();
    }
  }, [profile]);

  const fetchProducts = async () => {
    try {
      console.log('📦 Fetching products from Supabase');
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      console.log('✅ Products fetched:', data?.length);
      setProducts(data || []);
    } catch (error: any) {
      console.error('❌ Error fetching products:', error);
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name');

      if (error) throw error;
      setCategories(data || []);
    } catch (error: any) {
      console.error('❌ Error fetching categories:', error);
    }
  };

  const handleAddProduct = async () => {
    if (profile?.role !== 'admin') {
      toast.error('Admin access required');
      return;
    }

    if (!newProduct.name || !newProduct.price) {
      toast.error('Please fill in required fields');
      return;
    }

    try {
      console.log('➕ Adding new product:', newProduct);

      const productData = {
        name: newProduct.name,
        description: newProduct.description || null,
        price: parseFloat(newProduct.price),
        original_price: newProduct.original_price ? parseFloat(newProduct.original_price) : null,
        category_id: newProduct.category_id || null,
        brand: newProduct.brand || null,
        images: newProduct.imageUrl ? [newProduct.imageUrl] : [],
        stock: parseInt(newProduct.stock) || 0,
        rating: 0,
        review_count: 0,
        features: newProduct.features.filter(f => f.trim() !== ''),
        specifications: {
          'Tire Size': newProduct.tireSize,
          'Load Index': newProduct.loadIndex,
          'Speed Rating': newProduct.speedRating,
          'Tread Pattern': newProduct.treadPattern,
          'Rim Size': newProduct.rimSize
        }
      };

      const { data, error } = await supabase
        .from('products')
        .insert([productData])
        .select();

      if (error) throw error;

      console.log('✅ Product added successfully');
      toast.success('Product added successfully');
      
      resetForm();
      setShowAddForm(false);
      fetchProducts();
    } catch (error: any) {
      console.error('❌ Error adding product:', error);
      toast.error(error.message || 'Failed to add product');
    }
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setNewProduct({
      name: product.name,
      description: product.description || '',
      price: product.price.toString(),
      original_price: product.original_price?.toString() || '',
      category_id: product.category_id || '',
      brand: product.brand || '',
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

  const handleUpdateProduct = async () => {
    if (!editingProduct || profile?.role !== 'admin') return;

    try {
      console.log('📝 Updating product:', editingProduct.id);

      const updateData = {
        name: newProduct.name,
        description: newProduct.description || null,
        price: parseFloat(newProduct.price),
        original_price: newProduct.original_price ? parseFloat(newProduct.original_price) : null,
        category_id: newProduct.category_id || null,
        brand: newProduct.brand || null,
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
        updated_at: new Date().toISOString()
      };

      const { error } = await supabase
        .from('products')
        .update(updateData)
        .eq('id', editingProduct.id);

      if (error) throw error;

      console.log('✅ Product updated successfully');
      toast.success('Product updated successfully');
      
      setEditingProduct(null);
      resetForm();
      fetchProducts();
    } catch (error: any) {
      console.error('❌ Error updating product:', error);
      toast.error(error.message || 'Failed to update product');
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (profile?.role !== 'admin') {
      toast.error('Admin access required');
      return;
    }

    try {
      console.log('🗑️ Deleting product:', id);

      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);

      if (error) throw error;

      console.log('✅ Product deleted successfully');
      toast.success('Product deleted successfully');
      fetchProducts();
    } catch (error: any) {
      console.error('❌ Error deleting product:', error);
      toast.error(error.message || 'Failed to delete product');
    }
  };

  const resetForm = () => {
    setNewProduct({
      name: '', description: '', price: '', original_price: '', category_id: '',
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
      const imageUrl = URL.createObjectURL(file);
      setNewProduct(prev => ({ ...prev, imageUrl }));
      toast.success('Image uploaded successfully');
    }
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (product.brand && product.brand.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const stats = {
    totalProducts: products.length,
    inStock: products.filter(p => p.stock > 0).length,
    lowStock: products.filter(p => p.stock > 0 && p.stock <= 10).length,
    outOfStock: products.filter(p => p.stock === 0).length,
    totalValue: products.reduce((sum, p) => sum + (p.price * p.stock), 0)
  };

  if (profile?.role !== 'admin') {
    return (
      <div className="text-center py-12">
        <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-xl font-semibold mb-2">Access Denied</h3>
        <p className="text-muted-foreground">Admin access required to manage products</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-muted-foreground">Loading products...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Products Management</h2>
        <Button onClick={() => setShowAddForm(true)} className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-xl">
          <Plus className="h-4 w-4 mr-2" />
          Add Product
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="backdrop-blur-lg bg-white/60 border-white/20 shadow-xl rounded-2xl">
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

        <Card className="backdrop-blur-lg bg-white/60 border-white/20 shadow-xl rounded-2xl">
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

        <Card className="backdrop-blur-lg bg-white/60 border-white/20 shadow-xl rounded-2xl">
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

        <Card className="backdrop-blur-lg bg-white/60 border-white/20 shadow-xl rounded-2xl">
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

        <Card className="backdrop-blur-lg bg-white/60 border-white/20 shadow-xl rounded-2xl">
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

      {/* Search */}
      <Card className="backdrop-blur-lg bg-white/60 border-white/20 shadow-xl rounded-2xl">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white/80 backdrop-blur-sm border-white/30 rounded-xl"
            />
          </div>
        </CardContent>
      </Card>

      {/* Add/Edit Product Form */}
      {(showAddForm || editingProduct) && (
        <Card className="backdrop-blur-lg bg-white/60 border-white/20 shadow-xl rounded-2xl">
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
                  className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                />
              </div>
              <div>
                <Label htmlFor="brand">Brand</Label>
                <Select value={newProduct.brand} onValueChange={(value) => setNewProduct(prev => ({ ...prev, brand: value }))}>
                  <SelectTrigger className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl">
                    <SelectValue placeholder="Select brand" />
                  </SelectTrigger>
                  <SelectContent className="backdrop-blur-md bg-white/90">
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
                className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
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
                  className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                />
              </div>
              <div>
                <Label htmlFor="originalPrice">Original Price (₹)</Label>
                <Input
                  id="originalPrice"
                  type="number"
                  value={newProduct.original_price}
                  onChange={(e) => setNewProduct(prev => ({ ...prev, original_price: e.target.value }))}
                  placeholder="0"
                  className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                />
              </div>
              <div>
                <Label htmlFor="stock">Stock Quantity</Label>
                <Input
                  id="stock"
                  type="number"
                  value={newProduct.stock}
                  onChange={(e) => setNewProduct(prev => ({ ...prev, stock: e.target.value }))}
                  placeholder="0"
                  className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <Label htmlFor="category">Category</Label>
              <Select value={newProduct.category_id} onValueChange={(value) => setNewProduct(prev => ({ ...prev, category_id: value }))}>
                <SelectTrigger className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent className="backdrop-blur-md bg-white/90">
                  {categories.map(category => (
                    <SelectItem key={category.id} value={category.id}>{category.name}</SelectItem>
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
                    className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                  />
                </div>
                <div>
                  <Label htmlFor="speedRating">Speed Rating</Label>
                  <Select value={newProduct.speedRating} onValueChange={(value) => setNewProduct(prev => ({ ...prev, speedRating: value }))}>
                    <SelectTrigger className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl">
                      <SelectValue placeholder="Select speed rating" />
                    </SelectTrigger>
                    <SelectContent className="backdrop-blur-md bg-white/90">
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
                    className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                  />
                </div>
                <div>
                  <Label htmlFor="treadPattern">Tread Pattern</Label>
                  <Select value={newProduct.treadPattern} onValueChange={(value) => setNewProduct(prev => ({ ...prev, treadPattern: value }))}>
                    <SelectTrigger className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl">
                      <SelectValue placeholder="Select tread pattern" />
                    </SelectTrigger>
                    <SelectContent className="backdrop-blur-md bg-white/90">
                      {treadPatterns.map(pattern => (
                        <SelectItem key={pattern} value={pattern}>{pattern}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="rimSize">Rim Size</Label>
                  <Select value={newProduct.rimSize} onValueChange={(value) => setNewProduct(prev => ({ ...prev, rimSize: value }))}>
                    <SelectTrigger className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl">
                      <SelectValue placeholder="Select rim size" />
                    </SelectTrigger>
                    <SelectContent className="backdrop-blur-md bg-white/90">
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
                    className="flex-1 bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                  />
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">or</span>
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="w-auto bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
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
                    className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                  />
                  {newProduct.features.length > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => removeFeature(index)}
                      className="backdrop-blur-md bg-white/50 border-white/30 rounded-xl"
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
                className="mt-2 backdrop-blur-md bg-white/50 border-white/30 rounded-xl"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Feature
              </Button>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4">
              <Button onClick={editingProduct ? handleUpdateProduct : handleAddProduct} className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-xl">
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
                className="backdrop-blur-md bg-white/50 border-white/30 rounded-xl"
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
          <Card key={product.id} className="backdrop-blur-lg bg-white/60 border-white/20 shadow-xl rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                <div className="w-20 h-20 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                  {product.images[0] ? (
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-200">
                      <Package className="h-8 w-8 text-gray-400" />
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-lg">{product.name}</h3>
                      <p className="text-muted-foreground text-sm">{product.description}</p>
                      <div className="flex items-center space-x-4 mt-2">
                        {product.brand && (
                          <span className="text-sm text-muted-foreground">
                            Brand: {product.brand}
                          </span>
                        )}
                        <span className="text-sm">
                          Rating: {product.rating} ({product.review_count} reviews)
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
                      {product.original_price && (
                        <div className="text-sm text-muted-foreground line-through">
                          ₹{product.original_price.toLocaleString()}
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
                        Created: {new Date(product.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" onClick={() => handleEditProduct(product)} className="backdrop-blur-md bg-white/50 border-white/30 rounded-xl">
                        <Edit2 className="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                      <Button variant="destructive" size="sm" onClick={() => handleDeleteProduct(product.id)} className="rounded-xl">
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
              {searchTerm 
                ? 'Try adjusting your search criteria'
                : 'Start by adding your first product'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsManagement;