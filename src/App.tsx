import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Inspiration from "./pages/Inspiration";
import Quiz from "./pages/Quiz";
import BodyShapeQuiz from "./pages/BodyShapeQuiz";
import QuizSubscription from "./pages/QuizSubscription";
import QuizResults from "./pages/QuizResults";
import Wardrobe from "./pages/Wardrobe";
import Live from "./pages/Live";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import CartPage from "./pages/Cart";
import SuccessPage from './pages/Success'; // ya jahan bhi file save ki ho
import './index.css'
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/inspiration" element={<Inspiration />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/quiz/body-shape" element={<BodyShapeQuiz />} />
          <Route path="/quiz-subscription" element={<QuizSubscription />} />
          <Route path="/quiz-results" element={<QuizResults />} />
          <Route path="/wardrobe" element={<Wardrobe />} />
          <Route path="/live" element={<Live />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/success" element={<SuccessPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
     


          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
