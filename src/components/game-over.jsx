import { Trophy } from "lucide-react";

export default function GameOver({ onRestart, score, totalQuestions }) {
    const percentage = (score / totalQuestions) * 100;
    return (
        <div className="p-8 text-center">

            <Trophy className="w-16 h-16  mx-auto mb-4 text-yellow-500" />

            <h2 className="text-2xl font-bold text-gray-800 mb-4">Game Over!</h2>

            <p className="text-lg font-semibold text-gray-500">Final Score: {score}/{totalQuestions}</p>

            <p className="text-gray-500 mt-2">You scored {Math.round(percentage)}%!</p>

            <button className="mt-6 inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
                onClick={onRestart}
            >
                Play Again</button>


        </div>
    );
}