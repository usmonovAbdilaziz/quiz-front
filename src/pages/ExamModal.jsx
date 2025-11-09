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
  const [times, setTimes] = useState(0);
  const [answers, setAnswers] = useState([]);

  // 🔹 Socket ulanadi
  useEffect(() => {
    const newSocket = io("http://localhost:4000/exam", {
      transports: ["websocket"],
      query: { roomId, studentId, name },
    });

    setSocket(newSocket);
    console.log("🟢 Student connected:", newSocket.id);

    setTimes(60 * quizs.length);
    return () => {
      newSocket.disconnect();
      console.log("🔴 Student disconnected");
    };
  }, [roomId, studentId, name]);
  useEffect(() => {
    const timer = setInterval(() => {
      setTimes((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);
  // 🔹 Javob tanlash
  const handleAnswer = (selectedAnswer) => {
    const currentQuestion = quizs[currentIndex];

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
    const isLastQuestion = currentIndex + 1 === quizs.length;

    if (isLastQuestion) {
      console.log("📘 Test yakunlandi:", updatedAnswers);
      closeModal();
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  };
  useEffect(() => {
    if (!socket) return;

    socket.on("room-closed", (data) => {
      closeModal();
      localStorage.clear();
    });

    return () => {
      socket.off("room-closed"); // cleanup
    };
  }, [socket]);
  const currentQuestion = quizs[currentIndex];
  const minutes = Math.floor(times / 60);
  const seconds = times % 60;
  return (
    <div className="fixed inset-0 flex justify-center items-center bg-white z-50">
      {!currentQuestion && <p>Savollar xali yuklanmadi</p>}
      <div className="bg-white text-black  rounded-2xl p-8 w-[1000px] ">
        {/* 🔹 Sarlavha */}
        {currentQuestion && (
          <div className="flex-col flex items-center">
            <h1 className="bg-black text-white text-3xl  shadow-lg font-bold py-4 px-30 rounded-4xl mb-40 text-center">
              Tug‘ri javobni tanlang
            </h1>
            <div className="bg-black mb-4 p-5 text-white flex justify-center w-90 rounded-2xl text-2xl">
              Sizda qolgan vaqit, {minutes}:{seconds}
            </div>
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
              Savol {currentIndex + 1} / {quizs.length}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ExamModal;
