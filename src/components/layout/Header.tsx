import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import ThemeSelector from '@/components/ThemeSelector';
import { 
  Search, 
  ShoppingCart, 
  User, 
  Menu, 
  Heart,
  Package,
  LogOut,
  Settings,
  Shield
} from 'lucide-react';

const Header = () => {
  const { user, profile, signOut } = useAuth();
  const { itemCount } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  console.log('🔝 Header rendering - User:', user?.email, 'Cart items:', itemCount);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      console.log('🔍 Search submitted:', searchQuery);
    }
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/shop', label: 'Shop' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' }
  ];

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-xl bg-white/80 border-b border-white/20 shadow-2xl">
      <div className="container-fluid">
        <div className="flex h-20 sm:h-24 items-center justify-between">
          {/* Company Logo */}
          <div className="flex items-center">
            <img
              src="https://cdn-ai.onspace.ai/onspace/project/image/na35cqm8zgQTjvJZE4z9t8/logo.gif"
              alt="Malabar Tyres Logo"
              className="h-20 w-auto sm:h-24"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navLinks.map(link => (
              <Link
                key={link.href}
                to={link.href}
                className="text-sm font-medium transition-all hover:text-primary relative group py-2"
              >
                {link.label}
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-orange-500 to-red-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full"></span>
              </Link>
            ))}
          </nav>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-500" />
              <Input
                type="search"
                placeholder="Search tires..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-60 lg:w-72 xl:w-80 pl-10 pr-4 bg-white/50 backdrop-blur-md border-white/30 focus:bg-white/70 transition-all duration-300 rounded-full shadow-lg hover:shadow-xl"
              />
            </div>
          </form>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Cart */}
            <Button variant="ghost" size="icon" asChild className="relative backdrop-blur-md bg-white/30 hover:bg-white/50 rounded-full border border-white/30 shadow-lg hover:shadow-xl transition-all duration-300">
              <Link to="/cart">
                <ShoppingCart className="h-4 w-4 sm:h-5 sm:w-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full text-xs w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center shadow-lg animate-bounce">
                    {itemCount > 99 ? '99+' : itemCount}
                  </span>
                )}
              </Link>
            </Button>

            {/* User Menu */}
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="backdrop-blur-md bg-white/30 hover:bg-white/50 rounded-full border border-white/30 shadow-lg">
                    <User className="h-4 w-4 sm:h-5 sm:w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 sm:w-56 backdrop-blur-lg bg-white/80 border-white/30 shadow-xl">
                  <div className="px-2 py-1.5 text-sm">
                    <p className="font-medium">{profile?.name || user.email}</p>
                    <p className="text-muted-foreground truncate">{user.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/profile" className="cursor-pointer">
                      <Settings className="mr-2 h-4 w-4" />
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/orders" className="cursor-pointer">
                      <Package className="mr-2 h-4 w-4" />
                      Orders
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/wishlist" className="cursor-pointer">
                      <Heart className="mr-2 h-4 w-4" />
                      Wishlist
                    </Link>
                  </DropdownMenuItem>
                  {profile?.role === 'admin' && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <Link to="/admin" className="cursor-pointer">
                          <Shield className="mr-2 h-4 w-4" />
                          Admin Dashboard
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link to="/admin/content" className="cursor-pointer">
                          <Settings className="mr-2 h-4 w-4" />
                          Content Management
                        </Link>
                      </DropdownMenuItem>
                    </>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden sm:flex items-center space-x-2 sm:space-x-3">
                <Button variant="ghost" asChild className="backdrop-blur-md bg-white/30 hover:bg-white/50 border border-white/30 rounded-full shadow-lg text-sm">
                  <Link to="/login">Login</Link>
                </Button>
                <Button asChild className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white border-0 rounded-full shadow-lg backdrop-blur-sm text-sm">
                  <Link to="/register">Register</Link>
                </Button>
              </div>
            )}

            {/* Theme Selector */}
            <ThemeSelector />

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden backdrop-blur-md bg-white/30 hover:bg-white/50 rounded-full border border-white/30 shadow-lg">
                  <Menu className="h-4 w-4 sm:h-5 sm:w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 sm:w-80 backdrop-blur-lg bg-white/80">
                <div className="flex flex-col space-y-4 mt-6">
                  {/* Mobile Search */}
                  <form onSubmit={handleSearch} className="md:hidden">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="search"
                        placeholder="Search tires..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 bg-white/50 backdrop-blur-md border-white/30 rounded-full shadow-lg"
                      />
                    </div>
                  </form>

                  {/* Mobile Navigation */}
                  <nav className="flex flex-col space-y-2">
                    {navLinks.map(link => (
                      <Link
                        key={link.href}
                        to={link.href}
                        className="text-sm font-medium p-3 rounded-xl hover:bg-white/40 backdrop-blur-sm transition-all shadow-sm"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>

                  {/* Mobile Auth */}
                  {!user && (
                    <div className="flex flex-col space-y-2 pt-4 border-t border-white/20 sm:hidden">
                      <Button asChild className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full shadow-lg">
                        <Link to="/login">Login</Link>
                      </Button>
                      <Button variant="outline" asChild className="backdrop-blur-md bg-white/30 border-white/30 rounded-full shadow-lg">
                        <Link to="/register">Register</Link>
                      </Button>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;