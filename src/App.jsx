import { useState, useEffect } from 'react'
import GameOver from './components/game-over';
import StartScreen from './components/start-screen';
import QuestionCard from './components/question-cards';
import Timer from './components/timer.jsx';
import { QUESTIONS } from "./question.js"

function App() {
  let [gameState, setGameState] = useState("start");
  let [selectedAnswer, setselectedAnswer] = useState(null);
  let [currQuestion, setCurrQuestion] = useState(0);
  let [score, setScore] = useState(0);
  const QUESTION_TIME = 10;
  let [timeLeft, setTimeLeft] = useState(QUESTION_TIME);

  // Timer effect
  useEffect(() => {
    let timer;
    if (gameState === "playing" && timeLeft > 0) {
      timer = setTimeout(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && gameState === "playing") {
      if (selectedAnswer === null) {
        if (currQuestion < QUESTIONS.length - 1) {
          setCurrQuestion((prev) => (prev + 1));
          setselectedAnswer(null);
          setTimeLeft(QUESTION_TIME);
        } else {
          setGameState("end");
        }
      }
    }

    return () => clearTimeout(timer);

  }, [timeLeft, gameState]);

  //onClick
  let handleAnswer = (index) => {
    setselectedAnswer(index);

    if (index === QUESTIONS[currQuestion].correct) {
      setScore((prev) => prev + 1);
    }

    setTimeout(() => {
      if (currQuestion < QUESTIONS.length - 1) {
        setCurrQuestion((prev) => (prev + 1));
        setselectedAnswer(null);
        setTimeLeft(QUESTION_TIME);
      } else {
        setGameState("end")
      }
    }, 500);

  }


  //Resets the whole game
  let startNewGame = () => {
    setGameState("playing");
    setCurrQuestion(0);
    setselectedAnswer(null);
    setScore(0);
    setTimeLeft(QUESTION_TIME);
  }



  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl p-6">
        {/* {console.log(currQuestion)} */}

        {gameState === "start" && <StartScreen onStart={startNewGame} />}

        {gameState === "playing" && (
          <div className="p-8">
            <Timer timeLeft={timeLeft} />
            <QuestionCard
              question={QUESTIONS[currQuestion]}
              onAnswerSelect={handleAnswer}
              selectedAnswer={selectedAnswer}
              currQuestion={currQuestion}
              totalQuestion={QUESTIONS.length}
            />
            <div className="mt-6 text-center font-semibold text-gray-600">
              Score: {score}/{QUESTIONS.length}
            </div>
          </div>
        )}

        {gameState === "end" && <GameOver onRestart={startNewGame} score={score} totalQuestions={QUESTIONS.length} />}

      </div>
    </div>
  );
}


export default App
