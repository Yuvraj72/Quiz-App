import { TimerIcon } from "lucide-react";

export default function Timer({ timeLeft }) {

    let colorClass = "text-green-600";

    if (timeLeft <= 5 && timeLeft > 2) {
        colorClass = "text-yellow-500";
    }

    if (timeLeft <= 2) {
        colorClass = "text-red-500";
    }

    return (
        <div className={`flex items-center justify-center mb-8 space-x-2 text-2xl font-bold ${colorClass}`}>
            <TimerIcon
                className={`w-6 h-6 ${timeLeft <= 5 ? "animate-pulse" : ""}`}
            />
            <span>{timeLeft}s</span>
        </div>
    );
}