import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Edit2, 
  Trash2, 
  Image,
  Save,
  Upload,
  Users,
  Presentation,
  Menu,
  MessageSquare,
  Star,
  Navigation,
  Layout
} from 'lucide-react';
import ProductsManagement from '@/components/admin/ProductsManagement';
import { toast } from 'sonner';

interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  cta: string;
  link: string;
  features: string[];
  order: number;
  active: boolean;
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  description: string;
  email?: string;
  phone?: string;
  order: number;
}

interface Testimonial {
  id: string;
  name: string;
  role: string;
  image: string;
  rating: number;
  comment: string;
  order: number;
  active: boolean;
}

interface MenuItem {
  id: string;
  label: string;
  href: string;
  order: number;
  active: boolean;
}

const AdminContent = () => {
  console.log('🎨 AdminContent rendering');

  // Mock header and footer content
  const [headerContent, setHeaderContent] = useState({
    logoText: 'Malabar Tyres',
    tagline: 'Premium Tire Solutions'
  });

  const [footerContent, setFooterContent] = useState({
    companyName: 'Malabar Tyres',
    description: 'Your trusted partner for premium quality tires with exceptional service and fast delivery across Kerala since 2010.',
    address: 'Malabar Street, Kozhikode, Kerala 673001, India',
    phone: '+91 9876543210',
    email: 'support@malabartyres.com'
  });

  // Mock menu items
  const [menuItems, setMenuItems] = useState<MenuItem[]>([
    { id: '1', label: 'Home', href: '/', order: 1, active: true },
    { id: '2', label: 'Shop', href: '/shop', order: 2, active: true },
    { id: '3', label: 'About', href: '/about', order: 3, active: true },
    { id: '4', label: 'Contact', href: '/contact', order: 4, active: true }
  ]);

  // Mock testimonials
  const [testimonials, setTestimonials] = useState<Testimonial[]>([
    {
      id: '1',
      name: 'Rajesh Kumar',
      role: 'Car Owner',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&fm=jpg&q=80',
      rating: 5,
      comment: 'Outstanding service and quality tires! The installation was professional and the prices are unbeatable in Kerala.',
      order: 1,
      active: true
    },
    {
      id: '2',
      name: 'Priya Nair',
      role: 'Fleet Manager',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&fm=jpg&q=80',
      rating: 5,
      comment: 'Malabar Tyres has been our trusted partner for years. Their expertise and genuine products make them our go-to choice.',
      order: 2,
      active: true
    }
  ]);

  // Mock hero slides data
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>([
    {
      id: '1',
      title: 'Premium Tire Collection',
      subtitle: 'Experience Superior Performance',
      description: 'Discover our extensive range of high-quality tires for all vehicle types. From passenger cars to heavy-duty trucks, we have the perfect tire for every journey.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=700&fit=crop&fm=jpg&q=80',
      cta: 'Shop Premium Tires',
      link: '/shop',
      features: ['Premium Quality', 'All Vehicle Types', 'Expert Installation'],
      order: 1,
      active: true
    }
  ]);

  // Mock team members data
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    {
      id: '1',
      name: 'Rajesh Kumar',
      role: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&fm=jpg&q=80',
      description: 'Leading the vision for exceptional tire service in Kerala',
      email: 'rajesh@malabartyres.com',
      phone: '+91 9876543210',
      order: 1
    }
  ]);

  const [editingSlide, setEditingSlide] = useState<HeroSlide | null>(null);
  const [editingTeamMember, setEditingTeamMember] = useState<TeamMember | null>(null);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const [showAddSlideForm, setShowAddSlideForm] = useState(false);
  const [showAddTeamForm, setShowAddTeamForm] = useState(false);
  const [showAddTestimonialForm, setShowAddTestimonialForm] = useState(false);
  const [showAddMenuForm, setShowAddMenuForm] = useState(false);

  const [newSlide, setNewSlide] = useState({
    title: '',
    subtitle: '',
    description: '',
    image: '',
    cta: '',
    link: '',
    features: [''],
    active: true
  });

  const [newTeamMember, setNewTeamMember] = useState({
    name: '',
    role: '',
    image: '',
    description: '',
    email: '',
    phone: ''
  });

  const [newTestimonial, setNewTestimonial] = useState({
    name: '',
    role: '',
    image: '',
    rating: 5,
    comment: '',
    active: true
  });

  const [newMenuItem, setNewMenuItem] = useState({
    label: '',
    href: '',
    active: true
  });

  const handleSaveHeaderFooter = () => {
    console.log('💾 Saving header/footer content');
    toast.success('Header and footer updated successfully');
  };

  const handleAddTestimonial = () => {
    if (!newTestimonial.name || !newTestimonial.comment) {
      toast.error('Please fill in required fields');
      return;
    }

    const testimonial: Testimonial = {
      id: Date.now().toString(),
      ...newTestimonial,
      order: testimonials.length + 1
    };

    setTestimonials(prev => [...prev, testimonial]);
    setNewTestimonial({ name: '', role: '', image: '', rating: 5, comment: '', active: true });
    setShowAddTestimonialForm(false);
    toast.success('Testimonial added successfully');
  };

  const handleDeleteTestimonial = (id: string) => {
    setTestimonials(prev => prev.filter(t => t.id !== id));
    toast.success('Testimonial deleted successfully');
  };

    const handleAddMenuItem = () => {
    if (!newMenuItem.label || !newMenuItem.href) {
      toast.error('Please fill in required fields');
      return;
    }

    const menuItem: MenuItem = {
      id: Date.now().toString(),
      ...newMenuItem,
      order: menuItems.length + 1
    };

    setMenuItems(prev => [...prev, menuItem]);
    setNewMenuItem({ label: '', href: '', active: true });
    setShowAddMenuForm(false);
    toast.success('Menu item added successfully');
  };

  const handleAddSlide = () => {
    if (!newSlide.title || !newSlide.image) {
      toast.error('Please fill in required fields');
      return;
    }

    const slide: HeroSlide = {
      id: Date.now().toString(),
      ...newSlide,
      order: heroSlides.length + 1
    };

    setHeroSlides(prev => [...prev, slide]);
    setNewSlide({
      title: '',
      subtitle: '',
      description: '',
      image: '',
      cta: '',
      link: '',
      features: [''],
      active: true
    });
    setShowAddSlideForm(false);
    toast.success('Hero slide added successfully');
  };

  const handleDeleteSlide = (id: string) => {
    setHeroSlides(prev => prev.filter(s => s.id !== id));
    toast.success('Slide deleted successfully');
  };

  const handleDeleteMenuItem = (id: string) => {
    setMenuItems(prev => prev.filter(m => m.id !== id));
    toast.success('Menu item deleted successfully');
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>, type: 'slide' | 'team' | 'testimonial') => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      
      if (type === 'slide') {
        setNewSlide(prev => ({ ...prev, image: imageUrl }));
      } else if (type === 'team') {
        setNewTeamMember(prev => ({ ...prev, image: imageUrl }));
      } else {
        setNewTestimonial(prev => ({ ...prev, image: imageUrl }));
      }
      
      toast.success('Image uploaded successfully');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container-fluid py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Content Management</h1>
            <p className="text-muted-foreground text-lg">Manage website content, sliders, team members, and testimonials</p>
          </div>
        </div>

        <Tabs defaultValue="header-footer" className="w-full">
                              <TabsList className="grid w-full grid-cols-7 backdrop-blur-lg bg-white/60 rounded-2xl">
            <TabsTrigger value="header-footer">Header & Footer</TabsTrigger>
            <TabsTrigger value="menu">Menu</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="slides">Hero Slides</TabsTrigger>
            <TabsTrigger value="team">Team Members</TabsTrigger>
            <TabsTrigger value="testimonials">Testimonials</TabsTrigger>
            <TabsTrigger value="slider-editor">Slider Editor</TabsTrigger>
          </TabsList>

          {/* Header & Footer Management */}
          <TabsContent value="header-footer" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Header Content */}
              <Card className="backdrop-blur-lg bg-white/60 border-white/20 shadow-2xl rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Layout className="h-5 w-5 mr-2" />
                    Header Content
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="logoText">Logo Text</Label>
                    <Input
                      id="logoText"
                      value={headerContent.logoText}
                      onChange={(e) => setHeaderContent(prev => ({ ...prev, logoText: e.target.value }))}
                      className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                    />
                  </div>
                  <div>
                    <Label htmlFor="tagline">Tagline</Label>
                    <Input
                      id="tagline"
                      value={headerContent.tagline}
                      onChange={(e) => setHeaderContent(prev => ({ ...prev, tagline: e.target.value }))}
                      className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Footer Content */}
              <Card className="backdrop-blur-lg bg-white/60 border-white/20 shadow-2xl rounded-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Layout className="h-5 w-5 mr-2" />
                    Footer Content
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      value={footerContent.companyName}
                      onChange={(e) => setFooterContent(prev => ({ ...prev, companyName: e.target.value }))}
                      className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                    />
                  </div>
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={footerContent.description}
                      onChange={(e) => setFooterContent(prev => ({ ...prev, description: e.target.value }))}
                      rows={3}
                      className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                    />
                  </div>
                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      value={footerContent.address}
                      onChange={(e) => setFooterContent(prev => ({ ...prev, address: e.target.value }))}
                      className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        value={footerContent.phone}
                        onChange={(e) => setFooterContent(prev => ({ ...prev, phone: e.target.value }))}
                        className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        value={footerContent.email}
                        onChange={(e) => setFooterContent(prev => ({ ...prev, email: e.target.value }))}
                        className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                      />
                    </div>
                  </div>
                  <Button onClick={handleSaveHeaderFooter} className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-xl">
                    <Save className="h-4 w-4 mr-2" />
                    Save Changes
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Menu Management */}
          <TabsContent value="menu" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Navigation Menu</h2>
              <Button onClick={() => setShowAddMenuForm(true)} className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-xl">
                <Plus className="h-4 w-4 mr-2" />
                Add Menu Item
              </Button>
            </div>

            {showAddMenuForm && (
              <Card className="backdrop-blur-lg bg-white/60 border-white/20 shadow-2xl rounded-2xl">
                <CardHeader>
                  <CardTitle>Add New Menu Item</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="menuLabel">Menu Label</Label>
                      <Input
                        id="menuLabel"
                        value={newMenuItem.label}
                        onChange={(e) => setNewMenuItem(prev => ({ ...prev, label: e.target.value }))}
                        placeholder="e.g., Products"
                        className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                      />
                    </div>
                    <div>
                      <Label htmlFor="menuHref">Link/URL</Label>
                      <Input
                        id="menuHref"
                        value={newMenuItem.href}
                        onChange={(e) => setNewMenuItem(prev => ({ ...prev, href: e.target.value }))}
                        placeholder="e.g., /products"
                        className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                      />
                    </div>
                  </div>
                  <div className="flex space-x-4">
                    <Button onClick={handleAddMenuItem} className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-xl">
                      <Save className="h-4 w-4 mr-2" />
                      Add Menu Item
                    </Button>
                    <Button variant="outline" onClick={() => setShowAddMenuForm(false)} className="backdrop-blur-md bg-white/50 border-white/30 rounded-xl">
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="grid gap-4">
              {menuItems.map(item => (
                <Card key={item.id} className="backdrop-blur-lg bg-white/60 border-white/20 shadow-2xl rounded-2xl">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <Navigation className="h-5 w-5 text-primary" />
                        <div>
                          <h3 className="font-semibold">{item.label}</h3>
                          <p className="text-sm text-muted-foreground">{item.href}</p>
                        </div>
                        <Badge variant={item.active ? 'default' : 'secondary'}>
                          {item.active ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                      <Button variant="destructive" size="sm" onClick={() => handleDeleteMenuItem(item.id)} className="rounded-xl">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Testimonials Management */}
          <TabsContent value="testimonials" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Customer Testimonials</h2>
              <Button onClick={() => setShowAddTestimonialForm(true)} className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-xl">
                <Plus className="h-4 w-4 mr-2" />
                Add Testimonial
              </Button>
            </div>

            {showAddTestimonialForm && (
              <Card className="backdrop-blur-lg bg-white/60 border-white/20 shadow-2xl rounded-2xl">
                <CardHeader>
                  <CardTitle>Add New Testimonial</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="testimonialName">Customer Name</Label>
                      <Input
                        id="testimonialName"
                        value={newTestimonial.name}
                        onChange={(e) => setNewTestimonial(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Enter customer name"
                        className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                      />
                    </div>
                    <div>
                      <Label htmlFor="testimonialRole">Role/Position</Label>
                      <Input
                        id="testimonialRole"
                        value={newTestimonial.role}
                        onChange={(e) => setNewTestimonial(prev => ({ ...prev, role: e.target.value }))}
                        placeholder="e.g., Car Owner"
                        className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="testimonialComment">Testimonial Comment</Label>
                    <Textarea
                      id="testimonialComment"
                      value={newTestimonial.comment}
                      onChange={(e) => setNewTestimonial(prev => ({ ...prev, comment: e.target.value }))}
                      placeholder="Enter customer testimonial"
                      rows={4}
                      className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                    />
                  </div>

                  <div>
                    <Label htmlFor="testimonialRating">Rating (1-5 stars)</Label>
                    <Input
                      id="testimonialRating"
                      type="number"
                      min="1"
                      max="5"
                      value={newTestimonial.rating}
                      onChange={(e) => setNewTestimonial(prev => ({ ...prev, rating: parseInt(e.target.value) }))}
                      className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                    />
                  </div>

                  <div>
                    <Label>Customer Image</Label>
                    <div className="space-y-2">
                      <Input
                        value={newTestimonial.image}
                        onChange={(e) => setNewTestimonial(prev => ({ ...prev, image: e.target.value }))}
                        placeholder="Enter image URL"
                        className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                      />
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-muted-foreground">Or</span>
                        <Input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e, 'testimonial')}
                          className="w-auto bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                        />
                      </div>
                      {newTestimonial.image && (
                        <img
                          src={newTestimonial.image}
                          alt="Preview"
                          className="w-16 h-16 object-cover rounded-full border-2 border-white/50"
                        />
                      )}
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <Button onClick={handleAddTestimonial} className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-xl">
                      <Save className="h-4 w-4 mr-2" />
                      Add Testimonial
                    </Button>
                    <Button variant="outline" onClick={() => setShowAddTestimonialForm(false)} className="backdrop-blur-md bg-white/50 border-white/30 rounded-xl">
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="grid sm:grid-cols-2 gap-6">
              {testimonials.map(testimonial => (
                <Card key={testimonial.id} className="backdrop-blur-lg bg-white/60 border-white/20 shadow-2xl rounded-2xl">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 object-cover rounded-full border-2 border-white/50"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h3 className="font-semibold">{testimonial.name}</h3>
                            <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm" className="backdrop-blur-md bg-white/50 border-white/30 rounded-xl">
                              <Edit2 className="h-4 w-4" />
                            </Button>
                            <Button variant="destructive" size="sm" onClick={() => handleDeleteTestimonial(testimonial.id)} className="rounded-xl">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <div className="flex items-center mb-2">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                        <p className="text-sm text-muted-foreground italic">"{testimonial.comment}"</p>
                        <Badge variant={testimonial.active ? 'default' : 'secondary'} className="mt-2">
                          {testimonial.active ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          {/* Hero Slides Management */}
          <TabsContent value="slides" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Hero Slides</h2>
              <Button onClick={() => setShowAddSlideForm(true)} className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-xl">
                <Plus className="h-4 w-4 mr-2" />
                Add Slide
              </Button>
            </div>

            {showAddSlideForm && (
              <Card className="backdrop-blur-lg bg-white/60 border-white/20 shadow-2xl rounded-2xl">
                <CardHeader>
                  <CardTitle>Add New Hero Slide</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="slideTitle">Slide Title</Label>
                      <Input
                        id="slideTitle"
                        value={newSlide.title}
                        onChange={(e) => setNewSlide(prev => ({ ...prev, title: e.target.value }))}
                        placeholder="Enter slide title"
                        className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                      />
                    </div>
                    <div>
                      <Label htmlFor="slideSubtitle">Subtitle</Label>
                      <Input
                        id="slideSubtitle"
                        value={newSlide.subtitle}
                        onChange={(e) => setNewSlide(prev => ({ ...prev, subtitle: e.target.value }))}
                        placeholder="Enter subtitle"
                        className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="slideDescription">Description</Label>
                    <Textarea
                      id="slideDescription"
                      value={newSlide.description}
                      onChange={(e) => setNewSlide(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Enter slide description"
                      rows={3}
                      className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="slideCta">Button Text</Label>
                      <Input
                        id="slideCta"
                        value={newSlide.cta}
                        onChange={(e) => setNewSlide(prev => ({ ...prev, cta: e.target.value }))}
                        placeholder="e.g., Shop Now"
                        className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                      />
                    </div>
                    <div>
                      <Label htmlFor="slideLink">Button Link</Label>
                      <Input
                        id="slideLink"
                        value={newSlide.link}
                        onChange={(e) => setNewSlide(prev => ({ ...prev, link: e.target.value }))}
                        placeholder="e.g., /shop"
                        className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                      />
                    </div>
                  </div>

                  <div>
                    <Label>Slide Image</Label>
                    <div className="space-y-2">
                      <Input
                        value={newSlide.image}
                        onChange={(e) => setNewSlide(prev => ({ ...prev, image: e.target.value }))}
                        placeholder="Enter image URL"
                        className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                      />
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-muted-foreground">Or</span>
                        <Input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleImageUpload(e, 'slide')}
                          className="w-auto bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                        />
                      </div>
                      {newSlide.image && (
                        <img
                          src={newSlide.image}
                          alt="Preview"
                          className="w-32 h-20 object-cover rounded-lg border-2 border-white/50"
                        />
                      )}
                    </div>
                  </div>

                  <div>
                    <Label>Features (up to 3)</Label>
                    {newSlide.features.map((feature, index) => (
                      <div key={index} className="flex gap-2 mt-2">
                        <Input
                          value={feature}
                          onChange={(e) => {
                            const updatedFeatures = [...newSlide.features];
                            updatedFeatures[index] = e.target.value;
                            setNewSlide(prev => ({ ...prev, features: updatedFeatures }));
                          }}
                          placeholder={`Feature ${index + 1}`}
                          className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl"
                        />
                        {newSlide.features.length > 1 && (
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={() => {
                              const updatedFeatures = newSlide.features.filter((_, i) => i !== index);
                              setNewSlide(prev => ({ ...prev, features: updatedFeatures }));
                            }}
                            className="backdrop-blur-md bg-white/50 border-white/30 rounded-xl"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                    {newSlide.features.length < 3 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setNewSlide(prev => ({ ...prev, features: [...prev.features, ''] }))}
                        className="mt-2 backdrop-blur-md bg-white/50 border-white/30 rounded-xl"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Feature
                      </Button>
                    )}
                  </div>

                  <div className="flex space-x-4">
                    <Button onClick={handleAddSlide} className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-xl">
                      <Save className="h-4 w-4 mr-2" />
                      Add Slide
                    </Button>
                    <Button variant="outline" onClick={() => setShowAddSlideForm(false)} className="backdrop-blur-md bg-white/50 border-white/30 rounded-xl">
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="grid gap-6">
              {heroSlides.map(slide => (
                <Card key={slide.id} className="backdrop-blur-lg bg-white/60 border-white/20 shadow-2xl rounded-2xl">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <img
                        src={slide.image}
                        alt={slide.title}
                        className="w-32 h-20 object-cover rounded-lg border-2 border-white/50"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-lg">{slide.title}</h3>
                            <p className="text-sm text-muted-foreground">{slide.subtitle}</p>
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm" onClick={() => setEditingSlide(slide)} className="backdrop-blur-md bg-white/50 border-white/30 rounded-xl">
                              <Edit2 className="h-4 w-4" />
                            </Button>
                            <Button variant="destructive" size="sm" onClick={() => handleDeleteSlide(slide.id)} className="rounded-xl">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{slide.description}</p>
                        <div className="flex items-center space-x-4">
                          <Badge variant={slide.active ? 'default' : 'secondary'}>
                            {slide.active ? 'Active' : 'Inactive'}
                          </Badge>
                          <span className="text-sm text-muted-foreground">Order: {slide.order}</span>
                          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <span>Features:</span>
                            {slide.features.map((feature, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {feature}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Team Members Management */}
          <TabsContent value="team" className="space-y-6">
            <div className="text-center py-12">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Team Members Management</h3>
              <p className="text-muted-foreground">
                Team members management interface would be implemented here
              </p>
            </div>
          </TabsContent>

          {/* Products Management */}
          <TabsContent value="products" className="space-y-6">
            <ProductsManagement />
          </TabsContent>
          {/* Slider Editor */}
          <TabsContent value="slider-editor" className="space-y-6">
            <div className="text-center py-12">
              <Presentation className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Advanced Slider Editor</h3>
              <p className="text-muted-foreground">
                Advanced slider editing tools and animations would be implemented here
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminContent;