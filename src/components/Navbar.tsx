import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home, Image, ClipboardList, Video, User, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const cartData = localStorage.getItem("cart");
  const cartCount = cartData ? JSON.parse(cartData).length : 0;
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-border/30">
      <div className="luxury-container">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link 
            to="/" 
            className="font-heading text-2xl md:text-3xl font-light tracking-luxury text-foreground hover:text-accent transition-colors duration-300"
          >
            Global Fashion Stylist
          </Link>

          {/* Navigation Links */}
          <div className="hidden lg:flex items-center gap-10">
            <Link to="/" className="luxury-link text-sm uppercase tracking-wide-luxury font-light hover:text-accent">
              Home
            </Link>
            <Link to="/inspiration" className="luxury-link text-sm uppercase tracking-wide-luxury font-light hover:text-accent">
              Inspiration
            </Link>
            <Link to="/quiz" className="luxury-link text-sm uppercase tracking-wide-luxury font-light hover:text-accent">
              Quiz
            </Link>
            <Link to="/live" className="luxury-link text-sm uppercase tracking-wide-luxury font-light hover:text-accent">
              Live
            </Link>
            <Link to="/profile" className="luxury-link text-sm uppercase tracking-wide-luxury font-light hover:text-accent">
              Profile
            </Link>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-6">
            {/* Cart */}
            <button 
              onClick={() => navigate('/cart')} 
              className="relative group"
              aria-label="Shopping cart"
            >
              <ShoppingCart className="h-5 w-5 text-foreground group-hover:text-accent transition-colors duration-300" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-background text-xs font-medium w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* CTA Button */}
            <Button variant="luxury" size="default" className="hidden md:inline-flex">
              Download App
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
