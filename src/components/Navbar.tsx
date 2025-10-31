import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sparkles, Home, Image, ClipboardList, Video, User, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import logo from "@/assets/logo.jpg"
const Navbar = () => {
const cartData = localStorage.getItem("cart");
const cartCount = cartData ? JSON.parse(cartData).length : 0;
const navigate=useNavigate();
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <Sparkles className="h-6 w-6 text-primary" />
            {/* <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"> */}
            {/* <img src={logo} className="w-11 h-11"/> */}
            <span className="bg-clip-text text-primary">
              Global Fashion Stylist
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2 text-sm font-medium hover:text-secondary transition-colors">
              <Home className="h-4 w-4" />
              Home
            </Link>
            <Link to="/inspiration" className="flex items-center gap-2 text-sm font-medium hover:text-secondary transition-colors">
              <Image className="h-4 w-4" />
              Inspiration
            </Link>
            <Link to="/quiz" className="flex items-center gap-2 text-sm font-medium hover:text-secondary transition-colors">
              <ClipboardList className="h-4 w-4" />
              Quiz
            </Link>
            <Link to="/live" className="flex items-center gap-2 text-sm font-medium hover:text-secondary transition-colors">
              <Video className="h-4 w-4" />
              Live
            </Link>
            <Link to="/profile" className="flex items-center gap-2 text-sm font-medium hover:text-secondary transition-colors">
              <User className="h-4 w-4" />
              Profile
            </Link>
          </div>
           <div className="text-primary hover:cursor-pointer" onClick={()=>{navigate('/cart')}} >
            <div>{cartCount}</div>
            <ShoppingCart size={20}/>
           </div>
          <Button className="bg-secondary text-white shadow-luxury">
            Download App
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
