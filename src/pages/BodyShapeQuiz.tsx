import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import quizHeroImage from "@/assets/quiz-hero.jpg";
import { ArrowRight, ArrowLeft, Check } from "lucide-react";

interface QuizAnswer {
  questionId: number;
  answer: string;
}

const Quiz = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [email, setEmail] = useState<string>("");
  const [showEmailStep, setShowEmailStep] = useState(false);

  const questions = [
    {
      id: 1,
      question: "How would you describe your shoulder width compared to your hips?",
      options: [
        { value: "wider", label: "My shoulders are noticeably wider than my hips", shapes: { "Inverted Triangle": 3 } },
        { value: "similar", label: "My shoulders and hips are roughly the same width", shapes: { "Rectangle": 2, "Hourglass": 1 } },
        { value: "narrower", label: "My hips are noticeably wider than my shoulders", shapes: { "Pear": 3 } },
        { value: "balanced", label: "My shoulders and hips are balanced with a defined waist", shapes: { "Hourglass": 3 } }
      ]
    },
    {
      id: 2,
      question: "Where do you tend to gain weight first?",
      options: [
        { value: "upper", label: "Upper body (arms, chest, back)", shapes: { "Apple": 3, "Inverted Triangle": 2 } },
        { value: "middle", label: "Midsection (waist and stomach)", shapes: { "Apple": 3, "Rectangle": 1 } },
        { value: "lower", label: "Lower body (hips, thighs, buttocks)", shapes: { "Pear": 3 } },
        { value: "evenly", label: "Evenly distributed throughout my body", shapes: { "Hourglass": 2, "Rectangle": 2 } }
      ]
    },
    {
      id: 3,
      question: "How defined is your waistline?",
      options: [
        { value: "very", label: "Very defined - there's a clear curve inward", shapes: { "Hourglass": 3, "Pear": 1 } },
        { value: "somewhat", label: "Somewhat defined - slight indentation", shapes: { "Hourglass": 1, "Pear": 2 } },
        { value: "minimal", label: "Minimal definition - fairly straight", shapes: { "Rectangle": 3, "Apple": 1 } },
        { value: "none", label: "Not defined - same width as hips and bust", shapes: { "Rectangle": 2, "Apple": 2 } }
      ]
    },
    {
      id: 4,
      question: "What is your bust size relative to your hips?",
      options: [
        { value: "larger", label: "My bust is larger than my hips", shapes: { "Inverted Triangle": 3, "Apple": 1 } },
        { value: "same", label: "My bust and hips are roughly the same size", shapes: { "Hourglass": 3, "Rectangle": 2 } },
        { value: "smaller", label: "My bust is smaller than my hips", shapes: { "Pear": 3 } },
        { value: "proportional", label: "They're proportional with a defined waist", shapes: { "Hourglass": 3 } }
      ]
    },
    {
      id: 5,
      question: "Which best describes your overall silhouette?",
      options: [
        { value: "curves", label: "Balanced curves top and bottom with a defined waist", shapes: { "Hourglass": 3 } },
        { value: "athletic", label: "Athletic and straight with minimal curves", shapes: { "Rectangle": 3 } },
        { value: "topHeavy", label: "Fuller on top with narrow hips", shapes: { "Inverted Triangle": 3, "Apple": 2 } },
        { value: "bottomHeavy", label: "Fuller on bottom with narrower shoulders", shapes: { "Pear": 3 } }
      ]
    }
  ];

  const calculateBodyShape = (answers: QuizAnswer[]): string => {
    const shapeScores: { [key: string]: number } = {
      "Hourglass": 0,
      "Pear": 0,
      "Apple": 0,
      "Rectangle": 0,
      "Inverted Triangle": 0
    };

    answers.forEach(answer => {
      const question = questions.find(q => q.id === answer.questionId);
      const option = question?.options.find(opt => opt.value === answer.answer);
      
      if (option?.shapes) {
        Object.entries(option.shapes).forEach(([shape, score]) => {
          shapeScores[shape] += score;
        });
      }
    });

    let maxScore = 0;
    let resultShape = "Rectangle";
    
    Object.entries(shapeScores).forEach(([shape, score]) => {
      if (score > maxScore) {
        maxScore = score;
        resultShape = shape;
      }
    });

    return resultShape;
  };

  const handleAnswerSelect = (answer: string) => {
    const newAnswers = [...answers, { questionId: questions[currentQuestion].id, answer }];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowEmailStep(true);
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setAnswers(answers.slice(0, -1));
    }
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const bodyShape = calculateBodyShape(answers);
    localStorage.setItem('userBodyShape', bodyShape);
    localStorage.setItem('userEmail', email);
    navigate("/quiz-subscription", { state: { bodyShape, email } });
  };

  const currentQ = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (showEmailStep) {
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
          <div className="absolute inset-0 bg-gradient-to-b from-black/85 to-black/60" />
          <div className="relative z-10 text-center text-white">
            <h1 className="font-heading text-4xl md:text-6xl font-light mb-4 tracking-luxury">Quiz Complete</h1>
            <p className="text-lg md:text-xl text-white/90 font-light">Get your personalized results</p>
          </div>
        </div>

        <main className="container mx-auto px-4 py-16 max-w-2xl">
          <div className="bg-card border border-border/50 rounded-none p-12 shadow-luxury">
            <button 
              onClick={() => setShowEmailStep(false)}
              className="flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 font-light tracking-wide"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to quiz
            </button>

            <h2 className="font-heading text-3xl font-light mb-3 tracking-luxury">Enter Your Email</h2>
            <p className="text-muted-foreground mb-8 leading-relaxed font-light">
              Receive your personalized body shape analysis and curated outfit recommendations
            </p>

            <form onSubmit={handleEmailSubmit} className="space-y-8">
              <div>
                <label htmlFor="email" className="block text-sm font-light tracking-wide text-foreground mb-3 uppercase">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="w-full px-6 py-4 rounded-none border border-border bg-background focus:border-primary focus:outline-none transition-colors font-light text-base"
                />
              </div>

              <button 
                type="submit"
                disabled={!email}
                className="w-full py-4 bg-primary text-primary-foreground rounded-none hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 font-light tracking-widest uppercase text-sm"
              >
                View My Results
                <ArrowRight className="h-5 w-5" />
              </button>

              <p className="text-xs text-muted-foreground text-center font-light leading-relaxed">
                We respect your privacy. Your email will only be used for personalized styling recommendations.
              </p>
            </form>
          </div>
        </main>
      </div>
    );
  }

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
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 to-black/60" />
        <div className="relative z-10 text-center text-white">
          <h1 className="font-heading text-4xl md:text-6xl font-light mb-4 tracking-luxury">Discover Your Body Shape</h1>
          <p className="text-lg md:text-xl text-white/90 font-light">Answer 5 questions to receive personalized recommendations</p>
        </div>
      </div>

      <main className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-light tracking-wide text-muted-foreground">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span className="text-sm font-light tracking-wide text-muted-foreground">
                {Math.round(progress)}% Complete
              </span>
            </div>
            <div className="h-1 bg-border rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Question Card */}
          <div className="bg-card border border-border/50 rounded-none p-12 shadow-luxury mb-8">
            {currentQuestion > 0 && (
              <button 
                onClick={handleBack}
                className="flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 font-light tracking-wide"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous question
              </button>
            )}

            <h2 className="font-heading text-2xl md:text-3xl font-light mb-10 leading-relaxed tracking-luxury">
              {currentQ.question}
            </h2>

            <div className="space-y-4">
              {currentQ.options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleAnswerSelect(option.value)}
                  className="group w-full p-6 border border-border hover:border-primary bg-background hover:bg-accent/5 transition-all duration-300 text-left rounded-none relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-300" />
                  <div className="relative flex items-center justify-between">
                    <span className="text-base font-light leading-relaxed pr-4 group-hover:text-primary transition-colors">
                      {option.label}
                    </span>
                    <div className="flex-shrink-0 w-6 h-6 rounded-full border-2 border-border group-hover:border-primary transition-colors flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-primary scale-0 group-hover:scale-100 transition-transform duration-300" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Info Text */}
          <p className="text-center text-sm text-muted-foreground font-light leading-relaxed max-w-xl mx-auto">
            Your answers help us determine your body shape and provide personalized outfit recommendations from Milan's finest stylists.
          </p>
        </div>
      </main>
    </div>
  );
};

export default Quiz;
