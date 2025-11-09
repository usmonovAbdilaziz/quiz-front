import { useEffect, useState } from "react";
import { io } from "socket.io-client";

function ExamModal({ quizs, closeModal }) {
  const testId = localStorage.getItem("quizId");
  const roomId = localStorage.getItem("roomId");
  const name = localStorage.getItem("studentName");
  const studentId = localStorage.getItem("studentId");
  const resultId = localStorage.getItem("resultId");

  const [socket, setSocket] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);

  // 🔹 Socket ulanadi
  useEffect(() => {
    const newSocket = io("http://localhost:4000/exam", {
      transports: ["websocket"],
      query: { roomId, studentId, name },
    });

    setSocket(newSocket);
    console.log("🟢 Student connected:", newSocket.id);

    return () => {
      newSocket.disconnect();
      console.log("🔴 Student disconnected");
    };
  }, [roomId, studentId, name]);

  // 🔹 Javob tanlash
  const handleAnswer = (selectedAnswer) => {
    const currentQuestion = quizs.qustions[currentIndex];

    const updatedAnswers = [
      {
        title: currentQuestion.title,
        answer1: selectedAnswer,
      },
    ];

    setAnswers(updatedAnswers);

    // 🔹 Serverga yuborish
    socket.emit("exam-answer", {
      resultId,
      studentId,
      name,
      quizId: testId,
      questions: updatedAnswers,
    });

    // 🔹 Keyingi savolga o‘tish yoki testni yakunlash
    const isLastQuestion = currentIndex + 1 === quizs.qustions.length;

    if (isLastQuestion) {
      console.log("📘 Test yakunlandi:", updatedAnswers);
      closeModal();
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const currentQuestion = quizs.qustions[currentIndex];
  return (
    <div className="fixed inset-0 flex justify-center items-center bg-white z-50">
      {!currentQuestion && <p>Savollar xali yuklanmadi</p>}
      <div className="bg-white text-black rounded-2xl p-8 w-[700px] ">
        {/* 🔹 Sarlavha */}
        {currentQuestion && (
          <div>
            <h1 className="bg-black text-white text-3xl shadow-lg font-bold py-4 rounded-xl mb-40 text-center">
              Tug‘ri javobni tanlang
            </h1>

            {/* 🔹 Savol */}
            <h2 className="text-2xl font-semibold shadow-lg bg-gray-100 p-4 rounded-xl mb-30 text-center">
              {currentQuestion.title}
            </h2>

            {/* 🔹 Javoblar */}
            <div className="flex flex-row justify-center gap-10">
              {currentQuestion.answers?.map((answer, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(answer)}
                  className="bg-black shadow-lg text-white text-xl p-10 rounded-xl hover:bg-gray-800 transition"
                >
                  {answer}
                </button>
              ))}
            </div>

            {/* 🔹 Progress */}
            <div className="text-center text-gray-600 mt-6">
              Savol {currentIndex + 1} / {quizs.qustions.length}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ExamModal;
