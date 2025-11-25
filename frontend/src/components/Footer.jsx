import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import { motion } from "framer-motion";

const Footer = () => {
  const quickLinks = [
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Advertising", path: "/advertising" },
    { name: "Contact", path: "/contact" },
    { name: "Book Pickup", path: "/book-pickup" }
  ];

  const services = [
    { name: "Household Pickups", path: "/services/household" },
    { name: "SME Services", path: "/services/sme" },
    { name: "Real-time Tracking", path: "/services/tracking" },
    { name: "Climate Reports", path: "/services/reports" },
    { name: "Bulk Collections", path: "/services/bulk" },
    { name: "Waste Analytics", path: "/services/analytics" }
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", name: "Facebook" },
    { icon: Twitter, href: "#", name: "Twitter" },
    { icon: Linkedin, href: "#", name: "LinkedIn" },
    { icon: Instagram, href: "#", name: "Instagram" }
  ];

  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Organization Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="flex items-center space-x-3">
              <img 
                src="/lovable-uploads/05bd3f99-e34e-40b0-95d9-32415fe53619.png" 
                alt="RecycleSmart Africa Logo" 
                className="h-12 w-12"
              />
              <div>
                <h3 className="font-bold text-lg">RecycleSmart Africa</h3>
                <p className="text-sm text-muted-foreground">
                  Smart Waste. Smarter Africa.
                </p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Transforming waste collection, tracking, and recycling across African cities. 
              From households to SMEs, we make waste management smarter, faster, and more sustainable.
            </p>
            
            {/* Newsletter Signup */}
            <div className="mt-6">
              <h4 className="font-semibold mb-3">Stay Connected</h4>
              <div className="flex space-x-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 rounded-md text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <button className="btn-accent text-sm px-4 py-2">
                  Subscribe
                </button>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground hover:text-accent transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Thematic Areas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="font-semibold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    to={service.path}
                    className="text-muted-foreground hover:text-accent transition-colors duration-200 text-sm"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 mt-1 text-accent flex-shrink-0" />
                 <div className="text-sm text-muted-foreground">
                   <p>Headquarters:</p>
                   <p>Nairobi, Kenya</p>
                 </div>
               </div>
               
               <div className="flex items-center space-x-3">
                 <Phone className="w-4 h-4 text-accent flex-shrink-0" />
                 <a 
                   href="tel:+254700000000" 
                   className="text-sm text-muted-foreground hover:text-accent transition-colors"
                 >
                   +254 700 000 000
                 </a>
               </div>
               
               <div className="flex items-center space-x-3">
                 <Mail className="w-4 h-4 text-accent flex-shrink-0" />
                 <a 
                   href="mailto:info@recyclesmartafrica.com" 
                   className="text-sm text-muted-foreground hover:text-accent transition-colors"
                 >
                   info@recyclesmartafrica.com
                </a>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="mt-6">
              <h4 className="font-semibold mb-3">Follow Us</h4>
              <div className="flex space-x-3">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors duration-200"
                      aria-label={social.name}
                    >
                      <IconComponent className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-white/20 mt-12 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">
              © 2024 RecycleSmart Africa. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;