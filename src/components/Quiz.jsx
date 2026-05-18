import { useState } from "react";

const questions = [
  {
    question: "What is hyper individualism?",
    options: ["A type of food", "A cultural mindset that emphasizes extreme independence", "a person", "67"],
    answer: "A cultural mindset that emphasizes extreme independence",
  },
  {
    question: "What is are the affects of Hyper Individualism",
    options: ["dizziness", "Increased loneliness", "depression", "sore throat"],
    answer: "Increased loneliness",
  },
  {
    question: "How can u prevent Hyper Individualism",
    options: ["Build strong relationships", "eat less food", "do drugs", "be nice"],
    answer: "Build strong relationships",
  },
  {
    question: "whos the best teacher",
    options: ["Mr. Smith", "Mr. D", "Mr. Wing", "Mr. Nick"],
    answer: "Mr. D",
  },
];

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (option) => {
    if (option === questions[current].answer) {
      setScore(score + 1);
    }

    const next = current + 1;
    if (next < questions.length) {
      setCurrent(next);
    } else {
      setFinished(true);
    }
  };

  return (

      <div className="bg-white rounded-2xl shadow-xl p-8 w-[90%] max-w-md text-center">
        
        {!finished ? (
          <>
            <h2 className="text-xl font-bold mb-4 text-gray-800">
              Question {current + 1} of {questions.length}
            </h2>

            <p className="text-lg mb-6 text-gray-700">
              {questions[current].question}
            </p>

            <div className="space-y-3">
              {questions[current].options.map((opt, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(opt)}
                  className="w-full py-2 px-4 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
                >
                  {opt}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Quiz Finished 🎉
            </h2>
            <p className="text-lg text-gray-700">
              Your Score: {score} / {questions.length}
            </p>

            <button
              onClick={() => {
                setCurrent(0);
                setScore(0);
                setFinished(false);
              }}
              className="mt-6 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition"
            >
              Restart Quiz
            </button>
          </>
        )}
      </div>
  );
}