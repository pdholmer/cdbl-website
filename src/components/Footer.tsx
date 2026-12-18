import { Link } from "react-router-dom";
import { SPORTSCONNECT_PORTAL_URL } from "@/config/season2027";
import cdblLogo from "@/assets/cdbl-footer-logo.png";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-foreground text-background pt-12 pb-24 md:pb-12">
      <div className="container">
        <div className="grid md:grid-cols-5 lg:grid-cols-[1fr_1fr_0.8fr_0.8fr_1.3fr] gap-8 mb-8">
          <div className="md:col-span-2">
            <img loading="lazy" decoding="async"
              src={cdblLogo} 
              alt="CDBL Logo" 
              className="h-16 w-auto mb-4"
            />
            <p className="text-sm opacity-80 mb-4">
              Central District Baseball League - Burlington & Plato Center, IL
            </p>
            <p className="text-sm opacity-80">
              Since 1987, CDBL has been dedicated to fostering the love of baseball in our community.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/new-to-cdbl" className="opacity-80 hover:opacity-100 transition-opacity">
                  New to CDBL?
                </Link>
              </li>
              <li>
                <Link to="/about" className="opacity-80 hover:opacity-100 transition-opacity">
                  About CDBL
                </Link>
              </li>
              <li>
                <Link to="/registration" className="opacity-80 hover:opacity-100 transition-opacity">
                  Registration
                </Link>
              </li>
              <li>
                <Link to="/in-house/teams" className="opacity-80 hover:opacity-100 transition-opacity">
                  Teams
                </Link>
              </li>
              <li>
                <Link to="/schedule" className="opacity-80 hover:opacity-100 transition-opacity">
                  Schedule
                </Link>
              </li>
              <li>
                <Link to="/fields" className="opacity-80 hover:opacity-100 transition-opacity">
                  Fields
                </Link>
              </li>
              <li>
                <Link to="/rules" className="opacity-80 hover:opacity-100 transition-opacity">
                  Rules & Policies
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">More</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/shop" className="opacity-80 hover:opacity-100 transition-opacity">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/rules" className="opacity-80 hover:opacity-100 transition-opacity">
                  Rules
                </Link>
              </li>
              <li>
                <Link to="/board" className="opacity-80 hover:opacity-100 transition-opacity">
                  Board
                </Link>
              </li>
              <li>
                <Link to="/volunteer" className="opacity-80 hover:opacity-100 transition-opacity">
                  Volunteer
                </Link>
              </li>
              <li>
                <Link to="/donate" className="opacity-80 hover:opacity-100 transition-opacity">
                  Donate
                </Link>
              </li>
              <li>
                <Link to="/sponsors" className="opacity-80 hover:opacity-100 transition-opacity">
                  Sponsors
                </Link>
              </li>
              <li>
                <Link to="/contact" className="opacity-80 hover:opacity-100 transition-opacity">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="min-w-0">
            <h4 className="font-bold mb-4">Connect With Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span className="opacity-80">Burlington & Plato Center, IL</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a href="mailto:Communications@cdbaseball.org" className="min-w-0 break-all opacity-80 hover:opacity-100 transition-opacity">
                  Communications@cdbaseball.org
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a href="tel:8475313237" className="opacity-80 hover:opacity-100 transition-opacity">847-531-3237</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-80">
            <p>
              © {new Date().getFullYear()} Central District Baseball League. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a 
                href={SPORTSCONNECT_PORTAL_URL} 
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-100 transition-opacity"
              >
                Sports Connect Portal
              </a>
              <a 
                href="https://strawberrycreekcreations.com/collections/cdbl_spiritwear" 
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-100 transition-opacity"
              >
                Spirit Wear Store
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
