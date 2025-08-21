
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, Youtube, Linkedin } from 'lucide-react';

const Footer = () => {
  console.log('🦶 Footer rendering');

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative backdrop-blur-md bg-slate-900/90 border-t border-white/10">
      <div className="container-fluid">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-12">
          {/* Company Info */}
          <div className="space-y-6">
            <p className="text-slate-300 text-sm leading-relaxed">
              Your trusted partner for premium quality tires with exceptional service and fast delivery across Kerala since 2010.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 backdrop-blur-sm bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 border border-white/20">
                <Facebook className="h-4 w-4 text-white" />
              </a>
              <a href="#" className="w-10 h-10 backdrop-blur-sm bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 border border-white/20">
                <Twitter className="h-4 w-4 text-white" />
              </a>
              <a href="#" className="w-10 h-10 backdrop-blur-sm bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 border border-white/20">
                <Instagram className="h-4 w-4 text-white" />
              </a>
              <a href="#" className="w-10 h-10 backdrop-blur-sm bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 border border-white/20">
                <Youtube className="h-4 w-4 text-white" />
              </a>
              <a href="#" className="w-10 h-10 backdrop-blur-sm bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 border border-white/20">
                <Linkedin className="h-4 w-4 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white text-lg">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="text-slate-300 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="text-slate-300 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block">
                  Shop Tires
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-300 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-300 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/orders" className="text-slate-300 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block">
                  Track Order
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white text-lg">Customer Service</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="text-slate-300 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block">
                  Installation Services
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block">
                  Tire Guide
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-300 hover:text-white transition-colors hover:translate-x-1 transform duration-200 block">
                  Warranty Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-white text-lg">Contact Info</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <Mail className="h-4 w-4 text-orange-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-white font-medium">Email</div>
                  <a href="mailto:support@malabartyres.com" className="text-slate-300 hover:text-white transition-colors">
                    support@malabartyres.com
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="h-4 w-4 text-orange-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-white font-medium">Phone</div>
                  <a href="tel:+919876543210" className="text-slate-300 hover:text-white transition-colors">
                    +91 9876543210
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-orange-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-white font-medium">Address</div>
                  <div className="text-slate-300">
                    Malabar Street<br />
                    Kozhikode, Kerala 673001<br />
                    India
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-slate-400">
              © {currentYear} Malabar Tyres. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center md:justify-end space-x-6 text-sm">
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                Cookie Policy
              </a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
