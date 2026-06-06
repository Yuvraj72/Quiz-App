import { CheckCircle, XCircle } from "lucide-react"
// import Timer from './components/timer.jsx';

export default function QuestionCard({
    question,
    onAnswerSelect,
    selectedAnswer,
    currQuestion,
    totalQuestion
}) {
    let getButtonClass = (index) => {
        if (selectedAnswer === null) return "hover:bg-gray-100"
        if (index === question.correct) return "bg-green-100 border-green-500"
        if (selectedAnswer === index) return "bg-red-100 border-red-500"
        return "opacity-50"
    }
    return (
        <div>
            {/* <Timer /> */}
            <h2 className="text-xl font-semibold text-gray-800 mb-2 ">
                Question {currQuestion + 1} out of {totalQuestion}
            </h2>

            <p className="text-gray-600 mb-4">{question.question}</p>
            <div className="space-y-3">
                {question.options.map((option, index) => (
                    <button
                        key={index}
                        disabled={selectedAnswer !== null}
                        className={`w-full p-4 text-left border rounded-lg 
                        ${getButtonClass(index)}`}
                        onClick={() => selectedAnswer === null && onAnswerSelect(index)}
                    >
                        <div className="flex items-center justify-between">
                            <span>{option}</span>
                            {selectedAnswer !== null && index === question.correct && <CheckCircle className="text-green-500" />}

                            {selectedAnswer === index && index !== question.correct && <XCircle className="text-red-500" />}
                        </div>

                    </button>
                ))}
            </div>
        </div>
    );
}