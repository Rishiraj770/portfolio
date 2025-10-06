
import { useState } from "react";
import { CheckCircle, XCircle, Clock } from "lucide-react";
import { Question } from "@/data/quizData";

interface QuestionCardProps {
  question: Question;
  onAnswer: (isCorrect: boolean, selectedAnswer: number) => void;
  questionNumber: number;
  totalQuestions: number;
}

const QuestionCard = ({ question, onAnswer, questionNumber, totalQuestions }: QuestionCardProps) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleAnswerSelect = (answerIndex: number) => {
    if (isAnswered) return;
    
    setSelectedAnswer(answerIndex);
    setShowFeedback(true);
    setIsAnswered(true);
    
    const isCorrect = answerIndex === question.correctAnswer;
    
    setTimeout(() => {
      onAnswer(isCorrect, answerIndex);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-600/50 p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Clock className="text-blue-400" size={20} />
            <span className="text-gray-300">
              Question {questionNumber} of {totalQuestions}
            </span>
          </div>
          <div className="bg-blue-500/20 px-3 py-1 rounded-full">
            <span className="text-blue-300 text-sm font-medium">{question.category}</span>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-white mb-6 leading-relaxed">
            {question.question}
          </h2>
        </div>

        <div className="space-y-4 mb-8">
          {question.options.map((option, index) => {
            let buttonClass = "w-full p-4 text-left bg-slate-700/50 border border-slate-600 rounded-xl text-white transition-all duration-200 hover:bg-slate-600/50 hover:border-blue-400/50";
            
            if (showFeedback && selectedAnswer === index) {
              if (index === question.correctAnswer) {
                buttonClass = "w-full p-4 text-left bg-green-500/20 border border-green-400 rounded-xl text-white";
              } else {
                buttonClass = "w-full p-4 text-left bg-red-500/20 border border-red-400 rounded-xl text-white";
              }
            } else if (showFeedback && index === question.correctAnswer) {
              buttonClass = "w-full p-4 text-left bg-green-500/20 border border-green-400 rounded-xl text-white";
            }

            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={isAnswered}
                className={buttonClass}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{option}</span>
                  {showFeedback && selectedAnswer === index && (
                    <div className="flex-shrink-0 ml-4">
                      {index === question.correctAnswer ? (
                        <CheckCircle className="text-green-400" size={24} />
                      ) : (
                        <XCircle className="text-red-400" size={24} />
                      )}
                    </div>
                  )}
                  {showFeedback && index === question.correctAnswer && selectedAnswer !== index && (
                    <CheckCircle className="text-green-400" size={24} />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {showFeedback && (
          <div className="bg-slate-700/30 rounded-xl p-6 border border-slate-600/30">
            <h3 className="text-lg font-semibold text-white mb-3">Explanation</h3>
            <p className="text-gray-300 leading-relaxed">{question.explanation}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionCard;
