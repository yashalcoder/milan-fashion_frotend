import { useNavigate, useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Package, Home, ShoppingBag, Mail } from 'lucide-react';

const SuccessPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [showConfetti, setShowConfetti] = useState(true);
    useEffect(() => {
    // ✅ Clear localStorage
    localStorage.removeItem("cart");




    console.log("🛒 Cart cleared successfully!");
    }, []);

  useEffect(() => {
    // Clear cart on success
    localStorage.setItem('cart', JSON.stringify([]));
    
    // Hide confetti after 3 seconds
    setTimeout(() => setShowConfetti(false), 3000);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-32 pb-12 flex items-center justify-center">
        {/* Confetti Effect */}
        {showConfetti && (
          <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
            {[...Array(50)].map((_, i) => (
              <div
                key={i}
                className="absolute animate-bounce"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `-20px`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${2 + Math.random() * 3}s`,
                }}
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{
                    backgroundColor: ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444'][
                      Math.floor(Math.random() * 5)
                    ],
                  }}
                />
              </div>
            ))}
          </div>
        )}

        <Card className="max-w-2xl w-full shadow-2xl border-0 overflow-hidden">
          {/* Success Icon with Animation */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-12 text-center">
            <div className="inline-block animate-bounce">
              <div className="bg-white rounded-full p-6 shadow-lg">
                <CheckCircle2 className="h-20 w-20 text-green-600" />
              </div>
            </div>
          </div>

          <CardContent className="p-8 md:p-12 text-center space-y-8">
            {/* Success Message */}
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-3">
                Payment Successful! 🎉
              </h1>
              <p className="text-gray-600 text-xl">
                Thank you for your purchase
              </p>
            </div>

            {/* Order Details */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-center gap-2 text-gray-700">
                <Package className="h-5 w-5 text-green-600" />
                <span className="font-semibold text-lg">Order Confirmed</span>
              </div>
              {sessionId && (
                <div className="bg-white p-4 rounded-lg border-2 border-green-200">
                  <p className="text-xs text-gray-500 mb-1">Order ID</p>
                  <p className="text-sm font-mono font-semibold text-gray-800">
                    {sessionId.slice(-16)}
                  </p>
                </div>
              )}
              <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                <Mail className="h-4 w-4" />
                <span>Confirmation email sent</span>
              </div>
            </div>

            {/* Info Message */}
            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-5">
              <p className="text-sm text-blue-900 leading-relaxed">
                📧 A confirmation email has been sent to your inbox with order details and tracking information. Your items will be shipped within 2-3 business days.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4">
              <Button 
                onClick={() => navigate('/results')}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-lg text-lg py-6"
                size="lg"
              >
                <ShoppingBag className="mr-2 h-5 w-5" />
                Continue Shopping
              </Button>
              
              <Button 
                onClick={() => navigate('/')}
                variant="outline"
                className="w-full text-lg py-6 border-2"
                size="lg"
              >
                <Home className="mr-2 h-5 w-5" />
                Go to Homepage
              </Button>
            </div>

            {/* Additional Info */}
            <div className="pt-6 border-t-2">
              <p className="text-sm text-gray-600">
                Need help? Contact our support team at{' '}
                <a 
                  href="mailto:support@yourstore.com" 
                  className="text-blue-600 hover:underline font-semibold"
                >
                  support@yourstore.com
                </a>
              </p>
              <p className="text-xs text-gray-500 mt-2">
                🔒 Your payment was processed securely by Stripe
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SuccessPage;