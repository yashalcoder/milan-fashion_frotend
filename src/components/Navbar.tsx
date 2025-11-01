import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
const cartData = localStorage.getItem("cart");
const cartCount = cartData ? JSON.parse(cartData).length : 0;
const navigate = useNavigate();

return ( <nav className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-border/30"> <div className="luxury-container"> <div className="flex items-center justify-between h-20">
{/* Logo */} <Link
         to="/"
         className="font-heading text-2xl md:text-3xl font-light tracking-luxury text-foreground hover:text-accent transition-colors duration-300"
       >
Global Fashion Stylist </Link>

      {/* Desktop & Tablet Navigation */}
      <div className="hidden lg:flex items-center gap-10">
        {["Home", "Inspiration", "Quiz", "Live", "Profile"].map((item) => (
          <Link
            key={item}
            to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
            className="luxury-link text-sm md:text-sm uppercase tracking-wide-luxury font-light hover:text-accent"
          >
            {item}
          </Link>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4 md:gap-6">
        {/* Cart */}
        <button
          onClick={() => navigate("/cart")}
          className="relative group"
          aria-label="Shopping cart"
        >
          <ShoppingCart className="h-5 w-5 md:h-6 md:w-6 text-foreground group-hover:text-accent transition-colors duration-300" />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-accent text-background text-xs md:text-sm font-medium w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>

        {/* CTA Button */}
        <Button variant="luxury" size="default" className="hidden md:inline-flex">
          Download App
        </Button>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden focus:outline-none"
          onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6 text-foreground" />
          ) : (
            <Menu className="h-6 w-6 text-foreground" />
          )}
        </button>
      </div>
    </div>

    {/* Mobile Menu */}
    {isMobileMenuOpen && (
      <div className="lg:hidden mt-2 bg-background shadow-md rounded-md p-4 flex flex-col gap-4">
        {["Home", "Inspiration", "Quiz", "Live", "Profile"].map((item) => (
          <Link
            key={item}
            to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
            className="luxury-link text-base uppercase font-light hover:text-accent"
            onClick={() => setMobileMenuOpen(false)}
          >
            {item}
          </Link>
        ))}
        <Button variant="luxury" size="default" onClick={() => setMobileMenuOpen(false)}>
          Download App
        </Button>
      </div>
    )}
  </div>
</nav>


);
};

export default Navbar;
