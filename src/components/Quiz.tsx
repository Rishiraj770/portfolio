
import { useState, useEffect } from "react";
import { Play, BookOpen } from "lucide-react";
import { quizQuestions, Question } from "@/data/quizData";
import QuestionCard from "./QuestionCard";
import QuizResults from "./QuizResults";

const Quiz = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [correctAnswers, setCorrectAnswers] = useState<number[]>([]);

  useEffect(() => {
    // Initialize correct answers array
    setCorrectAnswers(quizQuestions.map(q => q.correctAnswer));
  }, []);

  const handleStartQuiz = () => {
    setQuizStarted(true);
  };

  const handleAnswer = (isCorrect: boolean, selectedAnswer: number) => {
    setUserAnswers(prev => [...prev, selectedAnswer]);
    
    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    setTimeout(() => {
      if (currentQuestionIndex < quizQuestions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
      } else {
        setShowResults(true);
      }
    }, 500);
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowResults(false);
    setQuizStarted(false);
    setUserAnswers([]);
  };

  const handleBackToHome = () => {
    window.location.href = '/';
  };

  if (!quizStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-600/50 p-8">
            <div className="mb-8">
              <BookOpen className="text-blue-400 mx-auto mb-4" size={80} />
              <h1 className="text-4xl font-bold text-white mb-4">Programming Quiz</h1>
              <p className="text-gray-300 text-lg leading-relaxed">
                Test your knowledge with our comprehensive programming quiz. 
                Answer questions about web development, JavaScript, CSS, and more!
              </p>
            </div>

            <div className="bg-slate-700/30 rounded-xl p-6 mb-8">
              <h3 className="text-lg font-semibold text-white mb-4">Quiz Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400 mb-1">{quizQuestions.length}</div>
                  <div className="text-gray-400">Questions</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400 mb-1">~5</div>
                  <div className="text-gray-400">Minutes</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400 mb-1">Mixed</div>
                  <div className="text-gray-400">Difficulty</div>
                </div>
              </div>
            </div>

            <button
              onClick={handleStartQuiz}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-3 mx-auto"
            >
              <Play size={24} />
              <span>Start Quiz</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4">
        <QuizResults
          score={score}
          totalQuestions={quizQuestions.length}
          onRestart={handleRestart}
          onHome={handleBackToHome}
          correctAnswers={correctAnswers}
          userAnswers={userAnswers}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-8 px-4">
      <div className="mb-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-800/30 rounded-xl p-4 mb-6">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-white">Programming Quiz</h1>
              <div className="text-gray-300">
                Score: <span className="text-blue-400 font-semibold">{score}/{currentQuestionIndex}</span>
              </div>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2 mt-4">
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      <QuestionCard
        question={quizQuestions[currentQuestionIndex]}
        onAnswer={handleAnswer}
        questionNumber={currentQuestionIndex + 1}
        totalQuestions={quizQuestions.length}
      />
    </div>
  );
};

export default Quiz;
