import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import quizHeroImage from "@/assets/quiz-hero.jpg";
import { ArrowRight, ArrowLeft } from "lucide-react";

const Quiz = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const questions = [
    {
      id: 0,
      question: "What's your body shape?",
      options: ["Hourglass", "Pear", "Apple", "Rectangle", "Inverted Triangle"]
    },
    {
      id: 1,
      question: "Which colors do you gravitate towards?",
      options: ["Warm tones (reds, oranges, yellows)", "Cool tones (blues, greens, purples)", "Neutrals (black, white, beige)", "Pastels", "Bold & Bright"]
    },
    {
      id: 2,
      question: "What's your style personality?",
      options: ["Bohemian", "Career/Professional", "Romantic", "Minimal", "Eclectic"]
    },
    {
      id: 3,
      question: "What's your typical occasion?",
      options: ["Office/Work", "Casual everyday", "Evening events", "Athletic/Active", "Mix of everything"]
    }
  ];

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Navigate to results page when quiz is complete
      navigate("/quiz-results");
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleAnswerChange = (value: string) => {
    setAnswers({ ...answers, [currentQuestion]: value });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div 
        className="relative h-64 flex items-center justify-center"
        style={{
          backgroundImage: `url(${quizHeroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40" />
        <div className="relative z-10 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Discover Your Style</h1>
          <p className="text-lg">Answer a few questions to get personalized recommendations</p>
        </div>
      </div>

      <main className="container mx-auto px-4 py-12">
        <Card className="max-w-2xl mx-auto shadow-luxury">
          <CardHeader>
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-muted-foreground">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span className="text-sm font-medium text-primary">
                {Math.round(((currentQuestion + 1) / questions.length) * 100)}% Complete
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2 mb-6">
              <div 
                className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              />
            </div>
            <CardTitle className="text-2xl">{questions[currentQuestion].question}</CardTitle>
            <CardDescription>Select the option that best describes you</CardDescription>
          </CardHeader>
          <CardContent>
            <RadioGroup 
              value={answers[currentQuestion] || ""} 
              onValueChange={handleAnswerChange}
              className="space-y-4"
            >
              {questions[currentQuestion].options.map((option, index) => (
                <div 
                  key={index} 
                  className="flex items-center space-x-3 p-4 rounded-lg border-2 hover:border-primary/50 transition-colors cursor-pointer"
                >
                  <RadioGroupItem value={option} id={`option-${index}`} />
                  <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>

            <div className="flex gap-4 mt-8">
              <Button 
                variant="outline" 
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                className="flex-1"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous
              </Button>
              <Button 
                onClick={handleNext}
                disabled={!answers[currentQuestion]}
                className="flex-1 bg-gradient-to-r from-primary to-secondary"
              >
                {currentQuestion === questions.length - 1 ? "Get Results" : "Next"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Quiz;
