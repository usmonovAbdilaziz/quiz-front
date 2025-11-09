import { useEffect, useState, useMemo } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { io } from "socket.io-client";
import { useNavigate } from "react-router-dom";

function ResultsModal() {
  const [results, setResults] = useState([]);
  const [openId, setOpenId] = useState(null);
  const navigate = useNavigate();

  const roomId = localStorage.getItem("roomId");
  const quizId = localStorage.getItem("quizId");
  const studentId = localStorage.getItem("studentId");

  useEffect(() => {
    const socket = io("http://localhost:4000/exam", {
      transports: ["websocket"],
      query: { roomId, studentId, quizId },
    });

    socket.emit("answer", (data) => {
      setResults(data.data || data);
      console.log("answers", data);
    });

    socket.on("disconnect", () => console.log("🔴 Socket disconnected"));

    return () => socket.disconnect();
  }, [roomId, studentId, quizId]);

  const winner = useMemo(() => {
    if (!results.length) return null;
    return results.reduce((best, current) => {
      const bestCount = best.questions.filter((q) => q.count === 1).length;
      const currentCount = current.questions.filter(
        (q) => q.count === 1
      ).length;
      return currentCount > bestCount ? current : best;
    });
  }, [results]);

  const toggleOpen = (id) => setOpenId(openId === id ? null : id);
  const handleClose = () => {
    localStorage.clear()
    navigate("/students");
  };
  return (
    <div className="fixed inset-0 flex justify-center items-center bg-white z-50 overflow-y-auto">
      <div className="bg-white text-black rounded-2xl p-8 w-[800px] shadow-2xl max-h-[90vh] overflow-hidden">
        {/* Sarlavha */}
        <h1 className="bg-black text-white text-3xl font-bold py-4 rounded-xl text-center shadow-lg">
          🧠 Test natijalari
        </h1>
        <button
          onClick={handleClose}
          className="bg-black text-white p-2 m-3 rounded-xl hover:shadow-lg "
        >
          {" "}
          close
        </button>

        {/* G‘olib */}
        {winner && (
          <div className="border border-green-500 rounded-xl p-4 mb-6 bg-green-50 text-center shadow">
            🏆{" "}
            <span className="font-bold text-green-700 text-xl">
              {winner.name}
            </span>{" "}
            — {winner.questions.filter((q) => q.count === 1).length} ta to‘g‘ri
            javob bilan g‘olib!
          </div>
        )}

        {/* Foydalanuvchilar ro‘yxati */}
        <div className="overflow-y-auto max-h-[400px] space-y-4">
          {results.length ? (
            results.map((student) => {
              const correct = student.questions.filter(
                (q) => q.count === 1
              ).length;
              const percent = (
                (correct / student.questions.length) *
                100
              ).toFixed(1);
              const isOpen = openId === student.id;

              return (
                <div
                  key={student.id}
                  className="mb-2 border border-gray-300 rounded-xl p-4 shadow-md hover:shadow-lg bg-gray-50 cursor-pointer"
                  onClick={() => toggleOpen(student.id)}
                >
                  {/* Yuqori qism */}
                  <div className="flex justify-between items-center">
                    <div>
                      <h2 className="text-xl font-semibold text-blue-700">
                        {student.name}
                      </h2>
                      <p className="text-gray-700">
                        ✅ {correct}/{student.questions.length} ta to‘g‘ri javob
                      </p>
                      <p className="text-gray-500 text-sm">
                        {percent}% aniqlik
                      </p>
                    </div>

                    {/* Toggle tugma */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation(); // Card click’ini to‘xtatadi
                        toggleOpen(student.id);
                      }}
                      className="flex items-center gap-1 text-blue-600 hover:text-blue-800 transition"
                    >
                      {isOpen ? (
                        <>
                          <ChevronUp size={18} /> <span>Yopish</span>
                        </>
                      ) : (
                        <>
                          <ChevronDown size={18} /> <span>Javoblar</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Pastdagi qism */}
                  {isOpen && (
                    <div className="mt-3 border-t border-gray-300 pt-3">
                      <ul className="space-y-2">
                        {student.questions.map((q, index) => (
                          <li
                            key={index}
                            className={`p-2 rounded-lg ${
                              q.count === 1 ? "bg-green-100" : "bg-red-100"
                            }`}
                          >
                            <p className="font-medium">
                              {index + 1}. {q.title}
                            </p>
                            <p className="text-sm text-gray-700">
                              ✅ To‘g‘ri javob: {q.answer2}
                            </p>
                            <p className="text-sm text-gray-500">
                              Sizning javobingiz: {q.answer1}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <p className="text-center text-gray-500">
              Natijalar yuklanmoqda...
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ResultsModal;
