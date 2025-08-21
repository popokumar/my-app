import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ArrowRight, Star, Truck, Shield, Headphones, Quote, Phone, Mail, MapPin } from 'lucide-react';
import HeroSlider from '@/components/HeroSlider';
import { useState } from 'react';
import { toast } from 'sonner';

const HomePage = () => {
  console.log('🏠 HomePage rendering');

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [newsletterEmail, setNewsletterEmail] = useState('');

  const featuredProducts = [
    {
      id: '1',
      name: 'Michelin Energy XM2+',
      price: 8999,
      originalPrice: 10499,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&fm=jpg&q=80',
      rating: 4.8,
      reviews: 2453,
      size: '185/65 R15'
    },
    {
      id: '2',
      name: 'Bridgestone Turanza T001',
      price: 12999,
      originalPrice: 14999,
      image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=400&h=300&fit=crop&fm=jpg&q=80',
      rating: 4.6,
      reviews: 1876,
      size: '205/55 R16'
    },
    {
      id: '3',
      name: 'Apollo Alnac 4G',
      price: 6999,
      image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=300&fit=crop&fm=jpg&q=80',
      rating: 4.9,
      reviews: 987,
      size: '175/65 R14'
    },
    {
      id: '4',
      name: 'Continental ContiPremiumContact 6',
      price: 15999,
      originalPrice: 17999,
      image: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=400&h=300&fit=crop&fm=jpg&q=80',
      rating: 4.7,
      reviews: 654,
      size: '225/50 R17'
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      role: 'Car Owner',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&fm=jpg&q=80',
      rating: 5,
      comment: 'Outstanding service and quality tires! The installation was professional and the prices are unbeatable in Kerala.'
    },
    {
      id: 2,
      name: 'Priya Nair',
      role: 'Fleet Manager',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&fm=jpg&q=80',
      rating: 5,
      comment: 'Malabar Tyres has been our trusted partner for years. Their expertise and genuine products make them our go-to choice.'
    },
    {
      id: 3,
      name: 'Suresh Menon',
      role: 'Taxi Driver',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&fm=jpg&q=80',
      rating: 5,
      comment: 'Best tire shop in Kozhikode! Quick service, fair pricing, and the tires last much longer than expected.'
    }
  ];

  const features = [
    {
      icon: Truck,
      title: 'Free Installation',
      description: 'Professional tire installation at your doorstep'
    },
    {
      icon: Shield,
      title: 'Quality Guarantee',
      description: '100% authentic tires with manufacturer warranty'
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Expert tire consultation and support'
    }
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('📞 Contact form submitted:', contactForm);
    toast.success('Thank you! We\'ll get back to you soon.');
    setContactForm({ name: '', email: '', message: '' });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('📧 Newsletter subscription:', newsletterEmail);
    toast.success('Successfully subscribed to our newsletter!');
    setNewsletterEmail('');
  };

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* Hero Slider */}
      <HeroSlider />

      {/* Features Section with Enhanced Mobile Responsiveness */}
      <section className="relative">
        <div className="container-fluid">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center p-6 sm:p-8 backdrop-blur-lg bg-white/40 border-white/30 shadow-2xl hover:bg-white/60 transition-all duration-500 hover:scale-105 rounded-2xl sm:rounded-3xl group">
                <CardContent className="space-y-4">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-orange-500 via-red-500 to-purple-600 rounded-2xl sm:rounded-3xl flex items-center justify-center mx-auto shadow-2xl group-hover:rotate-12 transition-all duration-500">
                    <feature.icon className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold">{feature.title}</h3>
                  <p className="text-sm sm:text-base text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section with Enhanced Mobile Layout */}
      <section className="bg-gradient-to-br from-slate-50/80 to-slate-100/80 backdrop-blur-lg py-16 sm:py-20 rounded-2xl sm:rounded-3xl mx-4 shadow-2xl">
        <div className="container-fluid">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div className="space-y-4 sm:space-y-6 order-2 lg:order-1">
              <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">About Malabar Tyres</h2>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                Since 2010, Malabar Tyres has been Kerala's trusted tire dealership, serving thousands of satisfied customers across the region. We specialize in premium quality tires from world-renowned brands, ensuring optimal performance and safety for all vehicle types.
              </p>
              <p className="text-sm sm:text-base text-muted-foreground">
                Our commitment to excellence, combined with expert installation services and honest advice, has made us the preferred choice for tire solutions in Kerala. From passenger cars to heavy-duty trucks, we have the perfect tire for every journey.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-full shadow-lg backdrop-blur-sm">
                  <Link to="/about">
                    Learn More About Us
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" asChild className="backdrop-blur-md bg-white/30 border-white/30 rounded-full shadow-lg hover:bg-white/50">
                  <Link to="/orders">
                    Track Your Order
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative order-1 lg:order-2">
              <img
                src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&h=400&fit=crop&fm=jpg&q=80"
                alt="Our tire shop"
                className="w-full h-auto rounded-2xl sm:rounded-3xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl sm:rounded-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products with Responsive Grid */}
      <section>
        <div className="container-fluid">
          <div className="text-center space-y-4 mb-8 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Featured Tires</h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Handpicked premium tires for every need and budget
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {featuredProducts.map((product) => (
              <Link key={product.id} to={`/product/${product.id}`} className="group">
                <Card className="overflow-hidden backdrop-blur-lg bg-white/40 border-white/30 shadow-2xl hover:bg-white/60 transition-all duration-500 hover:scale-105 rounded-2xl sm:rounded-3xl">
                  <div className="aspect-square overflow-hidden relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {product.originalPrice && (
                      <div className="absolute top-2 sm:top-3 left-2 sm:left-3 bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs px-2 sm:px-3 py-1 rounded-full shadow-lg">
                        Sale
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4 sm:p-6 space-y-3">
                    <h3 className="font-semibold text-sm sm:text-base line-clamp-2 group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">{product.size}</p>
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center">
                        <Star className="h-3 w-3 sm:h-4 sm:w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs sm:text-sm text-muted-foreground ml-1">
                          {product.rating} ({product.reviews})
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-lg sm:text-xl font-bold">₹{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-xs sm:text-sm text-muted-foreground line-through">
                          ₹{product.originalPrice}
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8 sm:mt-12">
            <Button asChild className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-full shadow-lg px-6 sm:px-8 py-3 backdrop-blur-sm">
              <Link to="/shop">
                Shop All Tires
                <ArrowRight className="ml-2 h-4 sm:h-5 w-4 sm:w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Customer Testimonials Section with Mobile Optimization */}
      <section className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-lg text-white py-16 sm:py-20 rounded-2xl sm:rounded-3xl mx-4 shadow-2xl">
        <div className="container-fluid">
          <div className="text-center space-y-4 mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold">What Our Customers Say</h2>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
              Don't just take our word for it - hear from satisfied customers across Kerala
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="backdrop-blur-lg bg-white/10 border-white/20 shadow-2xl rounded-2xl sm:rounded-3xl p-4 sm:p-6 hover:bg-white/20 transition-all duration-500">
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <div className="relative">
                    <Quote className="absolute -top-2 -left-2 h-6 w-6 sm:h-8 sm:w-8 text-white/20" />
                    <p className="text-sm sm:text-base text-white/90 italic pl-4 sm:pl-6">{testimonial.comment}</p>
                  </div>
                  <div className="flex items-center space-x-3 pt-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-white/20"
                    />
                    <div>
                      <h4 className="font-semibold text-sm sm:text-base text-white">{testimonial.name}</h4>
                      <p className="text-xs sm:text-sm text-slate-300">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription with Mobile Layout */}
      <section className="bg-gradient-to-br from-slate-50/80 to-slate-100/80 backdrop-blur-lg py-12 sm:py-16 rounded-2xl sm:rounded-3xl mx-4 shadow-2xl">
        <div className="container-fluid">
          <div className="max-w-2xl mx-auto text-center space-y-4 sm:space-y-6">
            <h3 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Stay Updated</h3>
            <p className="text-base sm:text-lg text-muted-foreground">
              Subscribe to our newsletter for the latest tire deals, maintenance tips, and industry news
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
                className="flex-1 bg-white/60 backdrop-blur-md border-white/30 rounded-full shadow-lg"
              />
              <Button type="submit" className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-full px-6 sm:px-8 shadow-lg backdrop-blur-sm">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Contact Enquiry Form with Enhanced Mobile Design */}
      <section className="py-16 sm:py-20">
        <div className="container-fluid">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-8 sm:mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Get In Touch</h2>
              <p className="text-base sm:text-lg text-muted-foreground">
                Have questions about tires or need expert advice? We're here to help!
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
              {/* Contact Form */}
              <Card className="backdrop-blur-lg bg-white/40 border-white/30 shadow-2xl rounded-2xl sm:rounded-3xl">
                <CardContent className="p-6 sm:p-8">
                  <form onSubmit={handleContactSubmit} className="space-y-4 sm:space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">Full Name</label>
                      <Input
                        id="name"
                        type="text"
                        value={contactForm.name}
                        onChange={(e) => setContactForm(prev => ({ ...prev, name: e.target.value }))}
                        required
                        className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl shadow-lg"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">Email Address</label>
                      <Input
                        id="email"
                        type="email"
                        value={contactForm.email}
                        onChange={(e) => setContactForm(prev => ({ ...prev, email: e.target.value }))}
                        required
                        className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl shadow-lg"
                      />
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                      <Textarea
                        id="message"
                        value={contactForm.message}
                        onChange={(e) => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                        required
                        rows={4}
                        className="bg-white/60 backdrop-blur-md border-white/30 rounded-xl shadow-lg"
                      />
                    </div>
                    <Button type="submit" className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-xl shadow-lg backdrop-blur-sm">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <div className="space-y-6 sm:space-y-8">
                <div className="space-y-4 sm:space-y-6">
                  <h3 className="text-xl sm:text-2xl font-bold">Contact Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg">
                        <Phone className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold">Phone</h4>
                        <p className="text-sm sm:text-base text-muted-foreground">+91 9876543210</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg">
                        <Mail className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold">Email</h4>
                        <p className="text-sm sm:text-base text-muted-foreground">support@malabartyres.com</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg">
                        <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold">Address</h4>
                        <p className="text-sm sm:text-base text-muted-foreground">Malabar Street, Kozhikode<br />Kerala 673001, India</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Business Hours</h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex justify-between">
                      <span>Monday - Friday</span>
                      <span>9:00 AM - 7:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span>9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span>10:00 AM - 4:00 PM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;