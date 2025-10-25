import { useNavigate, useSearchParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ShoppingBag, Trash2, CreditCard, CheckCircle2, XCircle } from 'lucide-react';
import { endianness } from 'os';

interface OutfitItem {
  id: number;
  image: string;
  title: string;
  description: string;
  occasion: string;
  items: string[];
  price: string;
}

const CartPage = () => {
const endpoint = import.meta.env.VITE_BACKEND_URL;

  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [cart, setCart] = useState<OutfitItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  // Check for payment success/cancel
  const paymentSuccess = searchParams.get('success');
  const paymentCanceled = searchParams.get('canceled');

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error parsing cart:', error);
        setCart([]);
      }
    }

    // Clear cart on successful payment
    if (paymentSuccess === 'true') {
      localStorage.setItem('cart', JSON.stringify([]));
      setCart([]);
      
      // Remove success param after 5 seconds
      setTimeout(() => {
        setSearchParams({});
      }, 5000);
    }

    // Remove canceled param after 5 seconds
    if (paymentCanceled === 'true') {
      setTimeout(() => {
        setSearchParams({});
      }, 5000);
    }
  }, [paymentSuccess, paymentCanceled, setSearchParams]);

  const removeFromCart = (id: number): void => {
    const newCart = cart.filter(item => item.id !== id);
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const clearCart = (): void => {
    setCart([]);
    localStorage.setItem('cart', JSON.stringify([]));
  };

  const calculateTotal = (): number => {
    return cart.reduce((total, item) => {
      const price = parseFloat(item.price.replace('$', ''));
      return total + price;
    }, 0);
  };

  const handleCheckout = async (): Promise<void> => {
    setLoading(true);
    
    try {
      const response = await fetch(`${endpoint}/api/create-checkout-session`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items: cart.map(item => ({
            id: item.id,
            title: item.title,
            description: item.description,
            price: parseFloat(item.price.replace('$', '')),
            quantity: 1
          }))
        })
      });

      if (!response.ok) {
        throw new Error('Failed to create checkout session');
      }

      const session = await response.json();
      
      if (session.url) {
        window.location.href = session.url;
      } else {
        throw new Error('No checkout URL received');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 pt-24 pb-12">
        {/* Success Alert */}
        {paymentSuccess === 'true' && (
          <Alert className="mb-6 border-green-500 bg-green-50">
            <CheckCircle2 className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              🎉 Payment successful! Thank you for your purchase. Your order has been confirmed.
            </AlertDescription>
          </Alert>
        )}

        {/* Canceled Alert */}
        {paymentCanceled === 'true' && (
          <Alert className="mb-6 border-yellow-500 bg-yellow-50">
            <XCircle className="h-4 w-4 text-yellow-600" />
            <AlertDescription className="text-yellow-800">
              Payment was canceled. Your items are still in the cart.
            </AlertDescription>
          </Alert>
        )}

        {cart.length === 0 && paymentSuccess !== 'true' ? (
          <Card className="max-w-md mx-auto text-center p-12">
            <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground mb-6">
              Add some stylish outfits to get started!
            </p>
            <Button 
              onClick={() => navigate('/results')}
              className="bg-gradient-to-r from-primary to-secondary"
            >
              Browse Outfits
            </Button>
          </Card>
        ) : paymentSuccess === 'true' ? (
          <Card className="max-w-md mx-auto text-center p-12">
            <CheckCircle2 className="h-16 w-16 text-green-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Order Confirmed!</h2>
            <p className="text-muted-foreground mb-6">
              Your payment was successful. We'll send you a confirmation email shortly.
            </p>
            <Button 
              onClick={() => navigate('/results')}
              className="bg-gradient-to-r from-primary to-secondary"
            >
              Continue Shopping
            </Button>
          </Card>
        ) : (
          <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Cart Items ({cart.length})</h2>
                <Button 
                  variant="outline" 
                  onClick={clearCart}
                  className="text-destructive"
                >
                  Clear All
                </Button>
              </div>

              {cart.map((item) => (
                <Card key={item.id} className="overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex gap-6">
                      <div className="w-32 h-40 rounded-lg overflow-hidden flex-shrink-0">
                        <img 
                          src={item.image} 
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                            <p className="text-sm text-muted-foreground mb-2">
                              {item.description}
                            </p>
                            <Badge variant="outline" className="mb-3">
                              {item.occasion}
                            </Badge>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeFromCart(item.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        
                        <div className="flex flex-wrap gap-2 mb-4">
                          {item.items.map((subItem, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {subItem}
                            </Badge>
                          ))}
                        </div>
                        
                        <div className="text-2xl font-bold text-primary">
                          {item.price}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>${calculateTotal().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Shipping</span>
                      <span>FREE</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tax</span>
                      <span>${(calculateTotal() * 0.1).toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-lg font-bold">Total</span>
                      <span className="text-2xl font-bold text-primary">
                        ${(calculateTotal() * 1.1).toFixed(2)}
                      </span>
                    </div>

                    <Button 
                      className="w-full bg-gradient-to-r from-primary to-secondary shadow-luxury"
                      size="lg"
                      onClick={handleCheckout}
                      disabled={loading}
                    >
                      <CreditCard className="mr-2 h-4 w-4" />
                      {loading ? 'Processing...' : 'Proceed to Checkout'}
                    </Button>
                  </div>

                  <div className="text-xs text-muted-foreground text-center pt-4">
                    🔒 Secure checkout powered by Stripe
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default CartPage;