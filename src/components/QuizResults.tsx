
import { Trophy, Target, RotateCcw, Home } from "lucide-react";

interface QuizResultsProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
  onHome: () => void;
  correctAnswers: number[];
  userAnswers: number[];
}

const QuizResults = ({ score, totalQuestions, onRestart, onHome, correctAnswers, userAnswers }: QuizResultsProps) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  
  const getScoreMessage = () => {
    if (percentage >= 90) return { message: "Outstanding! 🎉", color: "text-yellow-400" };
    if (percentage >= 80) return { message: "Excellent work! 👏", color: "text-green-400" };
    if (percentage >= 70) return { message: "Good job! 👍", color: "text-blue-400" };
    if (percentage >= 60) return { message: "Not bad! 👌", color: "text-purple-400" };
    return { message: "Keep practicing! 💪", color: "text-orange-400" };
  };

  const { message, color } = getScoreMessage();

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-600/50 p-8 text-center">
        <div className="mb-8">
          <Trophy className="text-yellow-400 mx-auto mb-4" size={80} />
          <h1 className="text-4xl font-bold text-white mb-4">Quiz Complete!</h1>
          <p className={`text-2xl font-semibold ${color}`}>{message}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-slate-700/30 rounded-xl p-6">
            <div className="flex items-center justify-center mb-3">
              <Target className="text-blue-400" size={32} />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Score</h3>
            <p className="text-3xl font-bold text-blue-400">{score}/{totalQuestions}</p>
          </div>

          <div className="bg-slate-700/30 rounded-xl p-6">
            <div className="flex items-center justify-center mb-3">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">%</span>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Percentage</h3>
            <p className="text-3xl font-bold text-green-400">{percentage}%</p>
          </div>

          <div className="bg-slate-700/30 rounded-xl p-6">
            <div className="flex items-center justify-center mb-3">
              <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">✓</span>
              </div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Correct</h3>
            <p className="text-3xl font-bold text-purple-400">{score}</p>
          </div>
        </div>

        <div className="mb-8">
          <div className="bg-slate-700/30 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Performance Breakdown</h3>
            <div className="w-full bg-slate-600 rounded-full h-4 mb-4">
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-4 rounded-full transition-all duration-1000"
                style={{ width: `${percentage}%` }}
              ></div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="text-green-400">
                ✓ Correct: {score} questions
              </div>
              <div className="text-red-400">
                ✗ Incorrect: {totalQuestions - score} questions
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onRestart}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-full font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
          >
            <RotateCcw size={20} />
            <span>Try Again</span>
          </button>
          <button
            onClick={onHome}
            className="border border-gray-600 text-gray-300 px-8 py-3 rounded-full font-medium hover:border-blue-400 hover:text-blue-400 transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <Home size={20} />
            <span>Back to Home</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizResults;
