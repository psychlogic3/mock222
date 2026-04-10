import { useState, useEffect, useCallback } from 'react';
import { questions, type Question } from './data/questions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { AlertCircle, CheckCircle, XCircle, Clock, ChevronLeft, ChevronRight, Send, User, Mail, BookOpen } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

interface UserInfo {
  name: string;
  email: string;
}

interface Answer {
  questionId: number;
  selectedOption: string | null;
}

interface QuizResult {
  question: Question;
  userAnswer: string | null;
  isCorrect: boolean;
  isAttempted: boolean;
}

const TOTAL_TIME = 90 * 60; // 90 minutes in seconds

function formatTime(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export default function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'registration' | 'instructions' | 'quiz' | 'results'>('landing');
  const [userInfo, setUserInfo] = useState<UserInfo>({ name: '', email: '' });
  const [emailError, setEmailError] = useState('');
  const [answers, setAnswers] = useState<Answer[]>(
    questions.map(q => ({ questionId: q.id, selectedOption: null }))
  );
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(TOTAL_TIME);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [results, setResults] = useState<QuizResult[]>([]);

  // Timer effect
  useEffect(() => {
    if (currentView === 'quiz' && timeRemaining > 0 && !quizSubmitted) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleSubmit();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [currentView, timeRemaining, quizSubmitted]);

  const handleRegistrationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(userInfo.email)) {
      setEmailError('Please enter a valid email address');
      return;
    }
    setEmailError('');
    setCurrentView('instructions');
  };

  const handleAnswerSelect = (option: string) => {
    setAnswers(prev => 
      prev.map(a => 
        a.questionId === questions[currentQuestionIndex].id 
          ? { ...a, selectedOption: option }
          : a
      )
    );
  };

  const handleSubmit = useCallback(() => {
    if (quizSubmitted) return;
    
    const calculatedResults: QuizResult[] = questions.map(q => {
      const userAnswer = answers.find(a => a.questionId === q.id)?.selectedOption || null;
      return {
        question: q,
        userAnswer,
        isCorrect: userAnswer === q.correctAnswer,
        isAttempted: userAnswer !== null
      };
    });
    
    setResults(calculatedResults);
    setQuizSubmitted(true);
    setCurrentView('results');
    setShowSubmitDialog(false);
  }, [answers, quizSubmitted]);

  const calculateScore = () => {
    let correct = 0;
    let wrong = 0;
    let unattempted = 0;
    
    results.forEach(r => {
      if (!r.isAttempted) unattempted++;
      else if (r.isCorrect) correct++;
      else wrong++;
    });
    
    const score = (correct * 4) + (wrong * -1) + (unattempted * 0);
    return { correct, wrong, unattempted, score };
  };

  const goToQuestion = (index: number) => {
    if (index >= 0 && index < questions.length) {
      setCurrentQuestionIndex(index);
    }
  };

  // Landing Page
  if (currentView === 'landing') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-blue-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-8 text-center">
            <div className="mb-6">
              <img 
                src="./logo.png" 
                alt="PsychLogic Logo" 
                className="h-20 mx-auto object-contain"
              />
            </div>
            <h1 className="text-3xl font-light text-slate-700 mb-2">
              PsychLogic
            </h1>
            <p className="text-lg text-slate-500 mb-2 italic">
              Where Psychology Meets Strategy
            </p>
            <Separator className="my-6 bg-slate-200" />
            <h2 className="text-xl font-medium text-slate-600 mb-4">
              NIMHANS & CIP All India Mock Test Series
            </h2>
            <p className="text-slate-500 mb-8">
              Clinical Psychology Mock Examination — Paper II (Advanced Level)
            </p>
            <Button 
              onClick={() => setCurrentView('registration')}
              className="bg-rose-400 hover:bg-rose-500 text-white px-8 py-6 text-lg rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Start Mock Test
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Registration Page
  if (currentView === 'registration') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-blue-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center">
            <div className="mb-4">
              <img 
                src="./logo.png" 
                alt="PsychLogic Logo" 
                className="h-16 mx-auto object-contain"
              />
            </div>
            <CardTitle className="text-2xl font-light text-slate-700">
              Registration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRegistrationSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-slate-600 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Full Name
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={userInfo.name}
                  onChange={(e) => setUserInfo(prev => ({ ...prev, name: e.target.value }))}
                  required
                  className="bg-white/50 border-slate-200 focus:border-rose-300 focus:ring-rose-200"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-600 flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email address"
                  value={userInfo.email}
                  onChange={(e) => {
                    setUserInfo(prev => ({ ...prev, email: e.target.value }));
                    setEmailError('');
                  }}
                  required
                  className="bg-white/50 border-slate-200 focus:border-rose-300 focus:ring-rose-200"
                />
                {emailError && (
                  <p className="text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {emailError}
                  </p>
                )}
              </div>
              <Button 
                type="submit"
                className="w-full bg-rose-400 hover:bg-rose-500 text-white py-6 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Continue
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Instructions Page
  if (currentView === 'instructions') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-blue-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl shadow-xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center">
            <div className="mb-4">
              <img 
                src="./logo.png" 
                alt="PsychLogic Logo" 
                className="h-16 mx-auto object-contain"
              />
            </div>
            <CardTitle className="text-2xl font-light text-slate-700">
              100 Questions | Marking Scheme (+4 / −1 / 0)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <h3 className="font-medium text-amber-800 mb-2 flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                INSTRUCTIONS
              </h3>
              <ul className="space-y-2 text-amber-700 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">•</span>
                  <span><strong>+4 marks</strong> for correct answer | <strong>−1 mark</strong> for wrong answer | <strong>0</strong> for unattempted</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">•</span>
                  <span><strong>Maximum Marks:</strong> 400</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">•</span>
                  <span>Each question has only <strong>ONE</strong> correct answer</span>
                </li>
                <li className="flex items-start gap-2 bg-rose-100 p-2 rounded">
                  <span className="text-rose-500 mt-1">📊</span>
                  <span className="text-rose-700 font-medium">Result will be shown immediately after submission — Make Sure to Check it in that Moment.</span>
                </li>
              </ul>
            </div>
            
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-2xl font-bold text-green-600">+4</p>
                <p className="text-sm text-green-700">Correct</p>
              </div>
              <div className="bg-red-50 p-4 rounded-lg">
                <p className="text-2xl font-bold text-red-600">-1</p>
                <p className="text-sm text-red-700">Wrong</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg">
                <p className="text-2xl font-bold text-slate-600">0</p>
                <p className="text-sm text-slate-700">Unattempted</p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 text-slate-600 bg-blue-50 p-3 rounded-lg">
              <Clock className="w-5 h-5 text-blue-500" />
              <span>Time Limit: <strong>90 Minutes</strong></span>
            </div>

            <Button 
              onClick={() => setCurrentView('quiz')}
              className="w-full bg-rose-400 hover:bg-rose-500 text-white py-6 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Start Test
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Quiz Page
  if (currentView === 'quiz') {
    const currentQuestion = questions[currentQuestionIndex];
    const currentAnswer = answers.find(a => a.questionId === currentQuestion.id)?.selectedOption;
    const attemptedCount = answers.filter(a => a.selectedOption !== null).length;

    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-blue-50 p-4">
        {/* Header */}
        <div className="max-w-6xl mx-auto mb-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-sm">
            <div className="flex items-center gap-4">
              <img src="./logo.png" alt="PsychLogic Logo" className="h-10 object-contain" />
              <div>
                <h1 className="text-lg font-medium text-slate-700">PsychLogic Mock Test</h1>
                <p className="text-sm text-slate-500">{userInfo.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <p className="text-xs text-slate-500">Attempted</p>
                <p className="font-medium text-slate-700">{attemptedCount}/100</p>
              </div>
              <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${
                timeRemaining < 300 ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
              }`}>
                <Clock className="w-4 h-4" />
                <span className="font-mono font-medium">{formatTime(timeRemaining)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Question Navigation Sidebar */}
          <Card className="lg:col-span-1 border-0 shadow-sm bg-white/80 backdrop-blur-sm h-fit">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Questions</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[calc(100vh-280px)]">
                <div className="grid grid-cols-5 gap-1">
                  {questions.map((q, idx) => {
                    const isAnswered = answers.find(a => a.questionId === q.id)?.selectedOption !== null;
                    const isCurrent = idx === currentQuestionIndex;
                    return (
                      <button
                        key={q.id}
                        onClick={() => goToQuestion(idx)}
                        className={`w-8 h-8 rounded text-xs font-medium transition-all ${
                          isCurrent 
                            ? 'bg-rose-400 text-white' 
                            : isAnswered 
                              ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Question Card */}
          <Card className="lg:col-span-3 border-0 shadow-lg bg-white/90 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Question {currentQuestionIndex + 1} of 100</span>
                {currentQuestion.category && (
                  <span className="text-xs px-3 py-1 bg-purple-100 text-purple-700 rounded-full">
                    {currentQuestion.category}
                  </span>
                )}
              </div>
              <Progress 
                value={((currentQuestionIndex + 1) / questions.length) * 100} 
                className="mt-2 h-1"
              />
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-lg text-slate-700 leading-relaxed whitespace-pre-line">
                {currentQuestion.question}
              </div>

              <RadioGroup 
                value={currentAnswer || ''} 
                onValueChange={handleAnswerSelect}
                className="space-y-3"
              >
                {currentQuestion.options.map((option, idx) => (
                  <div 
                    key={idx}
                    className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                      currentAnswer === option.charAt(0) 
                        ? 'border-rose-400 bg-rose-50' 
                        : 'border-slate-100 hover:border-rose-200 hover:bg-slate-50'
                    }`}
                    onClick={() => handleAnswerSelect(option.charAt(0))}
                  >
                    <RadioGroupItem 
                      value={option.charAt(0)} 
                      id={`option-${idx}`}
                      className="border-rose-400 text-rose-500"
                    />
                    <Label 
                      htmlFor={`option-${idx}`} 
                      className="flex-1 cursor-pointer text-slate-700"
                    >
                      {option}
                    </Label>
                  </div>
                ))}
              </RadioGroup>

              <div className="flex items-center justify-between pt-4">
                <Button
                  variant="outline"
                  onClick={() => goToQuestion(currentQuestionIndex - 1)}
                  disabled={currentQuestionIndex === 0}
                  className="flex items-center gap-2"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </Button>

                {currentQuestionIndex === questions.length - 1 ? (
                  <Button
                    onClick={() => setShowSubmitDialog(true)}
                    className="bg-green-500 hover:bg-green-600 text-white flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Submit
                  </Button>
                ) : (
                  <Button
                    onClick={() => goToQuestion(currentQuestionIndex + 1)}
                    className="bg-rose-400 hover:bg-rose-500 text-white flex items-center gap-2"
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Submit Confirmation Dialog */}
        <Dialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
          <DialogContent className="bg-white">
            <DialogHeader>
              <DialogTitle className="text-xl text-slate-700">Submit Test?</DialogTitle>
              <DialogDescription className="text-slate-500">
                You have attempted {attemptedCount} out of 100 questions.
                {attemptedCount < 100 && (
                  <span className="block mt-2 text-amber-600">
                    ⚠️ {100 - attemptedCount} questions are still unattempted.
                  </span>
                )}
              </DialogDescription>
            </DialogHeader>
            <div className="flex gap-3 justify-end mt-4">
              <Button variant="outline" onClick={() => setShowSubmitDialog(false)}>
                Continue Test
              </Button>
              <Button 
                onClick={handleSubmit}
                className="bg-green-500 hover:bg-green-600 text-white"
              >
                Yes, Submit
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  // Results Page
  if (currentView === 'results') {
    const { correct, wrong, unattempted, score } = calculateScore();
    const percentage = (score / 400) * 100;

    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-purple-50 to-blue-50 p-4">
        {/* Results Summary */}
        <div className="max-w-4xl mx-auto mb-6">
          <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
            <CardHeader className="text-center">
              <div className="mb-4">
                <img src="./logo.png" alt="PsychLogic Logo" className="h-16 mx-auto object-contain" />
              </div>
              <CardTitle className="text-2xl font-light text-slate-700">
                Test Results
              </CardTitle>
              <p className="text-slate-500">{userInfo.name} | {userInfo.email}</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-green-50 p-4 rounded-xl text-center">
                  <p className="text-3xl font-bold text-green-600">{correct}</p>
                  <p className="text-sm text-green-700">Correct (+{correct * 4})</p>
                </div>
                <div className="bg-red-50 p-4 rounded-xl text-center">
                  <p className="text-3xl font-bold text-red-600">{wrong}</p>
                  <p className="text-sm text-red-700">Wrong ({wrong * -1})</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl text-center">
                  <p className="text-3xl font-bold text-slate-600">{unattempted}</p>
                  <p className="text-sm text-slate-700">Unattempted (0)</p>
                </div>
                <div className="bg-rose-50 p-4 rounded-xl text-center">
                  <p className="text-3xl font-bold text-rose-600">{score}</p>
                  <p className="text-sm text-rose-700">Total Score /400</p>
                </div>
              </div>

              <div className="bg-slate-100 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-600">Percentage</span>
                  <span className="font-bold text-slate-700">{percentage.toFixed(1)}%</span>
                </div>
                <Progress value={percentage} className="h-3" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Results */}
        <div className="max-w-4xl mx-auto space-y-4">
          <h2 className="text-xl font-medium text-slate-700 mb-4">Detailed Analysis</h2>
          
          {results.map((result, idx) => (
            <Card 
              key={result.question.id} 
              className={`border-0 shadow-sm ${
                result.isCorrect 
                  ? 'bg-green-50/50' 
                  : result.isAttempted 
                    ? 'bg-red-50/50' 
                    : 'bg-slate-50/50'
              }`}
            >
              <CardContent className="p-5">
                <div className="flex items-start gap-4">
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    result.isCorrect 
                      ? 'bg-green-100 text-green-600' 
                      : result.isAttempted 
                        ? 'bg-red-100 text-red-600' 
                        : 'bg-slate-100 text-slate-500'
                  }`}>
                    {result.isCorrect ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : result.isAttempted ? (
                      <XCircle className="w-5 h-5" />
                    ) : (
                      <span className="text-sm">{idx + 1}</span>
                    )}
                  </div>
                  <div className="flex-1 space-y-3">
                    <div>
                      <span className="text-xs text-slate-500">Q{idx + 1}</span>
                      {result.question.category && (
                        <span className="text-xs px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full ml-2">
                          {result.question.category}
                        </span>
                      )}
                      <p className="text-slate-700 mt-1 whitespace-pre-line">{result.question.question}</p>
                    </div>

                    <div className="space-y-1">
                      {result.question.options.map((opt, optIdx) => {
                        const optLetter = opt.charAt(0);
                        const isCorrect = optLetter === result.question.correctAnswer;
                        const isSelected = optLetter === result.userAnswer;
                        
                        return (
                          <div 
                            key={optIdx}
                            className={`p-2 rounded text-sm ${
                              isCorrect 
                                ? 'bg-green-100 text-green-800 border border-green-300' 
                                : isSelected && !isCorrect
                                  ? 'bg-red-100 text-red-800 border border-red-300'
                                  : 'text-slate-600'
                            }`}
                          >
                            {opt}
                            {isCorrect && <span className="ml-2 text-green-600 font-medium">✓ Correct</span>}
                            {isSelected && !isCorrect && <span className="ml-2 text-red-600 font-medium">✗ Your answer</span>}
                          </div>
                        );
                      })}
                    </div>

                    <div className="bg-white/70 rounded-lg p-3">
                      <p className="text-sm text-slate-600">
                        <span className="font-medium text-slate-700">Explanation:</span>{' '}
                        {result.question.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="max-w-4xl mx-auto mt-8 pb-8 text-center">
          <Button 
            onClick={() => window.location.reload()}
            className="bg-rose-400 hover:bg-rose-500 text-white px-8 py-6 rounded-full"
          >
            Take Test Again
          </Button>
        </div>
      </div>
    );
  }

  return null;
}
