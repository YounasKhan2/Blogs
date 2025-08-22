import Link from 'next/link';
import { Facebook, Twitter, Instagram, Youtube, Mail, MapPin, Phone, Github, Linkedin } from 'lucide-react';
import { FooterAd } from './AdSenseWrapper';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Footer Ad Section */}
        <div className="bg-gray-800 py-4">
          <FooterAd />
        </div>
      
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">TB</span>
              </div>
              <span className="text-xl font-bold">TechBlog Pro</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your ultimate destination for the latest tech reviews, mobile reviews, laptop reviews, AI news, and gadget accessories. Stay ahead with cutting-edge technology insights.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Instagram size={20} />
              </a>
              
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/tech-reviews" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Tech Reviews
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/categories/mobile-reviews" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Mobile Reviews
                </Link>
              </li>
              <li>
                <Link href="/categories/laptop-reviews" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Laptop Reviews
                </Link>
              </li>
              <li>
                <Link href="/categories/ai" className="text-gray-400 hover:text-white transition-colors text-sm">
                  AI Technology
                </Link>
              </li>
              <li>
                <Link href="/categories/software-reviews" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Software Reviews
                </Link>
              </li>
              <li>
                <Link href="/categories/accessories-gadgets" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Accessories & Gadgets
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-blue-400" />
                <span className="text-gray-400 text-sm">younaskk120@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-blue-400" />
                <span className="text-gray-400 text-sm">+92 (313) 081-2324</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={16} className="text-blue-400 mt-0.5" />
                <span className="text-gray-400 text-sm">
                  Quetta, Balochistan<br />
                  Pakistan
                </span>
              </div>
            </div>
          </div>
        </div>



        {/* Legal Links */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © 2025 TechBlog Pro. All rights reserved.
            </div>
            <div className="flex space-x-6">
              <Link href="/privacy-policy" className="text-gray-400 hover:text-white transition-colors text-sm">
                Privacy Policy
              </Link>
              <Link href="/terms-conditions" className="text-gray-400 hover:text-white transition-colors text-sm">
                Terms & Conditions
              </Link>
              <Link href="/sitemap" className="text-gray-400 hover:text-white transition-colors text-sm">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
