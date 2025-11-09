import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";

export function Test() {

  const navigate = useNavigate();
  const [socket, setSocket] = useState(null);
  const [students, setStudents] = useState([]);
  const [code, setCode] = useState("");
  const [timeLeft, setTimeLeft] = useState(null); // ⏱ Qolgan vaqt (soniya)
  const [isStarted, setIsStarted] = useState(false);

  const quizId = localStorage.getItem("quizId");
  const teacherId = localStorage.getItem("teacherId");
  const roomId = localStorage.getItem("roomId");

  // 🧩 1. Room kodi generatsiyasi (agar yo‘q bo‘lsa)
  useEffect(() => {
    if (!roomId) {
      const newCode = String(Math.floor(100000 + Math.random() * 900000));
      localStorage.setItem("roomId", newCode);
      setCode(newCode);
    } else {
      setCode(roomId);
    }
  }, [roomId]);

  // 🧩 2. Socket ulanishi
  useEffect(() => {
    if (!code) return;

    const newSocket = io("http://localhost:4000/exam", {
      transports: ["websocket"],
      query: { roomId: code, quizId, teacherId },
    });

    setSocket(newSocket);

    newSocket.on("connect", () => {
      console.log("🟢 Teacher connected:", newSocket.id);
    });

    newSocket.on("user-joined", (data) => {
      setStudents(data.students || []);
      console.log("👥 Yangi student:", data);
    });

    newSocket.on("disconnect", () => {
      console.log("🔴 Teacher disconnected");
    });

    return () => newSocket.disconnect();
  }, [code, quizId, teacherId]);

  // 🧩 3. Countdown timer (vaqtni orqaga sanash)
  useEffect(() => {
    if (!isStarted || timeLeft === null) return;

    if (timeLeft === 0) {
      setIsStarted(false);
      alert("⏰ Test vaqti tugadi!");
      return;
    }

    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [isStarted, timeLeft]);

//   //close room
// const closeRoom = () => {
//   if (!socket) return;

//   const roomId = localStorage.getItem("roomId");
//   socket.emit("close-room", { roomId }); // ✅ roomId ni yuboramiz

//   console.log(`🚪 Room ${roomId} yopildi`);
// };

  // 🧩 4. Testni boshlash
  const handleStart = () => {
    if (!socket) return;
    socket.emit("start-exam", {
      roomId: code,
      quizId,
      teacherId,
      endTime: timeLeft,
    });

    setIsStarted(true);
    navigate("/home/testroom");
  };


  return (
    <div className="flex flex-col items-center justify-center  relative">
    {/* Sarlavha */}
      <h1 className="text-4xl font-bold mb-40 bg-black text-white px-50 py-4 rounded-4xl">
        Kirish uchun kod
      </h1>
      <div className="flex justify-between gap-20 items-start">
        {/* Chap tomonda — Code */}
        <div className="flex flex-col items-center">
          <span className="text-black text-lg mb-2">Kirish uchun kod</span>
          <div className="bg-black text-white p-6 rounded-xl font-bold text-4xl tracking-widest">
            {code || "------"}
          </div>
        </div>

        {/* O‘ng tomonda — Studentlar */}
        <div className="flex flex-col items-center bg-black text-white p-6 rounded-2xl">
          <p className="text-xl mb-3">O‘quvchilar: {students.length}/20</p>
          <ul className="text-sm space-y-1 text-left max-h-60 overflow-auto">
            {students.map((s, i) => (
              <li key={s.studentId}>
                {i + 1}. {s.name || s.studentId}
              </li>
            ))}
          </ul>
          <button
            onClick={handleStart}
            className="mt-6 bg-white text-black rounded-xl text-2xl px-8 py-3 hover:bg-gray-200 transition"
          >
            Boshlash
          </button>
        </div>
      </div>
    </div>
  );
}
