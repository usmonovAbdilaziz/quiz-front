import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import ExamModal from "./ExamModal";
import ResultsModal from "./ResultsModal";

function ExamRoom() {
  const [socket, setSocket] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const [students, setStudents] = useState([]);
  const [showExamModal, setShowExamModal] = useState(false);
  const [showResultsModal, setShowResultsModal] = useState(false);
  const [result, setResult] = useState({ name: "", testId: "", questions: [] });

  const roomId = localStorage.getItem("roomId");
  const studentId = localStorage.getItem("studentId");
  const name = localStorage.getItem("studentName");

  // 🔹 1. Socket ulanishi
  useEffect(() => {
    const newSocket = io("http://localhost:4000/exam", {
      transports: ["websocket"],
      query: { roomId, studentId, name },
    });

    setSocket(newSocket);
    console.log("🟢 Socket connected:", newSocket.id);

    // 🔹 Student qo‘shilganda
    newSocket.on("user-joined", ({ students }) => {
      setStudents(students);
    });

    // 🔹 Test boshlandi
    newSocket.on("quiz-started", ({ quiz }) => {
      console.log("📘 Test boshlandi:", quiz);
      localStorage.setItem("quizId", quiz.id);
      setResult({ name, testId: quiz.id, questions: [] });
    });

    // 🔹 Student chiqib ketganda
    newSocket.on("user-left", ({ studentId }) => {
      setStudents((prev) => prev.filter((s) => s.studentId !== studentId));
    });

    // 🔹 Uzilish holati
    newSocket.on("disconnect", () => {
      console.log("🔴 Socket disconnected");
    });
  }, [roomId, studentId, name]);

  // 🔹 2. Result yaratish va test boshlanishi
  useEffect(() => {
    if (!socket) return; // socket hali ulanmagan bo‘lishi mumkin

    // 🔹 Result yaratish so‘rovi
    socket.emit("create-result", {
      studentId,
      name,
      quizId: localStorage.getItem("quizId"),
      questions: [],
    });

    // 🔹 Result yaratilganda
    const handleResultCreated = (data) => {
      console.log("✅ Result created:", data);
      setQuiz(data.questions);
      setShowExamModal(true);
    };
   

    // 🔹 Result saqlanganda
    const handleResultSaved = ({ result }) => {
      console.log(result);

      localStorage.setItem("resultId", result.data.id);
      console.log("💾 Result ID saqlandi:", result.data.id);
    };

    socket.on("result-created", handleResultCreated);
    socket.on("result-saved", handleResultSaved);
  }, [result]);

  // 🔹 3. Modalni yopish funksiyasi
  const handleCloseExam = () => {
    setShowExamModal(false);
    setShowResultsModal(true);
  };

  // 🔹 4. UI
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      {/* Sarlavha */}
      <h1 className="text-4xl font-bold mb-10 bg-black text-white px-10 py-4 rounded-2xl shadow-md">
        {showExamModal ? "Tug‘ri javobni tanlang" : "Boshlanishga oz qoldi..."}
      </h1>

      {/* O‘quvchilar ro‘yxati */}
      <div className="flex justify-center items-start">
        <div className="flex flex-col items-center bg-black text-white p-6 rounded-2xl shadow-md">
          <p className="text-xl mb-3">O‘quvchilar: {students.length}/20</p>
          <ul className="text-sm space-y-1 text-left">
            {students.map((s, idx) => (
              <li key={s.studentId}>
                {idx + 1}. {s.name}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Modallar */}
      {showExamModal && <ExamModal quizs={quiz} closeModal={handleCloseExam} />}
      {showResultsModal && <ResultsModal />}
    </div>
  );
}

export default ExamRoom;
