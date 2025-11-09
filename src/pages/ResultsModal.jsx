import axios from "axios";
import { useEffect, useState, useMemo } from "react";
import { ChevronDown, ChevronUp } from "lucide-react"; // 🔹 chiroyli strelka ikonalar uchun
import { io } from "socket.io-client";

function ResultsModal() {
  const [results, setResults] = useState([]);
  const [openId, setOpenId] = useState(null);
  const roomId = localStorage.getItem('roomId')
  const quizId = localStorage.getItem("quizId");
  const studentId = localStorage.getItem("studentId");

  useEffect(() => {
    const newSocket = io("http://localhost:4000/exam", {
      transports: ["websocket"],
      query: { roomId, studentId, quizId },
    });
    newSocket.emit("answer", (data) => {
      setResults(data.data||data);
      console.log("answers", data);
    });
    // 🔹 Uzilish holati
    newSocket.on("disconnect", () => {
      console.log("🔴 Socket disconnected");
    });
  }, []);

  // 🔹 Ma'lumotlarni olish
  // useEffect(() => {
  //   (async () => {
  //     try {
  //       const response = await axios.get(
  //         `http://localhost:4000/resault/${testId}/test`
  //       );
  //       setResults(response.data.data || response.data);
  //     } catch (error) {
  //       console.error("❌ Error fetching results:", error);
  //     }
  //   })();
  // }, [testId]);

  // // 🔹 G‘olibni topamiz (eng ko‘p count=1)
  const winner = useMemo(() => {
    if (results.length === 0) return null;
    return results.reduce((best, current) => {
      const bestCount = best.questions.filter((q) => q.count === 1).length;
      const currentCount = current.questions.filter(
        (q) => q.count === 1
      ).length;
      return currentCount > bestCount ? current : best;
    });
  }, [results]);

  // // 🔹 Har bir ishtirokchi uchun ochish/yopish holati
  const toggleOpen = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-white z-50 overflow-y-auto">
      <div className="bg-white text-black rounded-2xl p-8 w-[800px] shadow-2xl">
        {/* 🔹 Sarlavha */}
        <h1 className="bg-black text-white text-3xl shadow-lg font-bold py-4 rounded-xl mb-8 text-center">
          🧠 Test natijalari
        </h1>

        {/* 🏆 G‘olib */}
        {winner && (
          <div className="border border-green-500 rounded-xl p-4 mb-8 bg-green-50 text-center shadow">
            🏆{" "}
            <span className="font-bold text-green-700 text-xl">
              {winner.name}
            </span>{" "}
            — {winner.questions.filter((q) => q.count === 1).length} ta to‘g‘ri
            javob bilan g‘olib!
          </div>
        )}

        {/* 🔹 Barcha ishtirokchilar */}
        {results.length > 0 ? (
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
                className="mb-6 border border-gray-300 rounded-xl p-6 shadow-md hover:shadow-lg transition bg-gray-50"
              >
        {/* 🔹 Yuqori qism (asosiy ma'lumot) */}
        <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-2xl font-semibold text-blue-700">
                      {student.name}
                    </h2>
                    <p className="text-gray-700">
                      ✅ {correct}/{student.questions.length} ta to‘g‘ri javob
                    </p>
                    <p className="text-gray-500 text-sm">{percent}% aniqlik</p>
                  </div>

        {/* 🔽 Tugma */}
        <button
                    onClick={() => toggleOpen(student.id)}
                    className="flex items-center gap-1 text-blue-600 hover:text-blue-800 transition"
                  >
                    {isOpen ? (
                      <>
                        <ChevronUp size={20} /> <span>Yopish</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown size={20} /> <span>Javoblar</span>
                      </>
                    )}
                  </button>
                </div>

        {/* 🔹 Pastdagi qism (javoblar) */}
        {isOpen && (
                  <div className="mt-5 border-t border-gray-300 pt-4">
                    <ul className="space-y-3">
                      {student.questions.map((q, index) => (
                        <li
                          key={index}
                          className={`p-3 rounded-xl ${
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
          <p className="text-center text-gray-500">Natijalar yuklanmoqda...</p>
        )}
      </div>
    </div>
  );
}

export default ResultsModal;
