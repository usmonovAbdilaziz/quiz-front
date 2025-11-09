import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import Winner from "./Winner";
import axios from "axios";

function TestRoom() {
  const [socket, setSocket] = useState(null);
  const [show, setShow] = useState(false);
  const [durationSec, setDurationSec] = useState(0);
  const [res, setRes] = useState(null);
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();

  const roomId = localStorage.getItem("roomId");
  const quizId = localStorage.getItem("quizId");
  const teacherId = localStorage.getItem("teacherId");
  const token = localStorage.getItem("token");

  // ✅ 1. Quizni olish
  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const res = await axios.get(`http://localhost:4000/quizs/${quizId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const quizData = res.data.data || res.data;
        setRes(quizData);

        // 🔹 Har bir savolga 60 soniya ajratamiz
        if (quizData?.questions?.length) {
          const totalTime = quizData.questions.length * 60;
          setDurationSec(totalTime);
        }
      } catch (error) {
        console.log("get quiz error", error);
      }
    };

    if (quizId && token) fetchQuiz();
  }, [quizId, token]);

  // ✅ 2. Socket ulanishi
  useEffect(() => {
    const newSocket = io("http://localhost:4000/exam", {
      transports: ["websocket"],
      query: { teacherId, quizId, roomId, endTime:durationSec*60 },
    });

    setSocket(newSocket);

    newSocket.on("connect", () => {
      console.log("🟢 Teacher connected:", newSocket.id);
    });

    newSocket.on("user-joined", (data) => {
      console.log("🧑‍🎓 Student joined:", data);
      setStudents((prev) => {
        if (!prev.find((s) => s.studentId === data.studentId)) {
          return [...prev, data];
        }
        return prev;
      });
    });
    newSocket.on("quiz-started",(data)=>{
      console.log("Quiz started:", data);
    });
    newSocket.on("disconnect", () => {
      console.log("🔴 Teacher disconnected");
    });

    return () => {
      newSocket.disconnect();
    };
  }, [roomId, quizId, teacherId]);

  // ✅ 3. Timer — faqat `res` kelganidan keyin boshlansin
  useEffect(() => {
    if (!res || durationSec <= 0) return;

    const interval = setInterval(() => {
      setDurationSec((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setShow(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [res]);

  // ✅ 4. Roomni yopish
  const closeRoom = () => {
    if (!socket) return;
    socket.emit("close-room", { roomId });
    setShow(true);
    setDurationSec(0);
    console.log(`🚪 Room ${roomId} yopildi`);
  };

  // ⏱ Sekundni minut va sekundga bo‘lamiz
  const minutes = Math.floor(durationSec / 60);
  const seconds = durationSec % 60;

  return (
    <div className="flex flex-col items-center min-h-screen">
      <div className="flex flex-col items-center">
        <p className="text-2xl  font-semibold mb-2">
          {minutes} daqiqa {seconds} soniya qoldi
        </p>

        <h1 className="text-4xl font-bold mb-10 bg-black text-white px-50 py-4 rounded-4xl text-center">
          Test boshlandi
        </h1>

        <div className="flex justify-center">
          <div className="bg-black text-white rounded-2xl font-bold p-10 flex items-center justify-center text-2xl">
            Test tugashiga <br /> ⏳ {minutes}:
            {seconds < 10 ? `0${seconds}` : seconds}
          </div>
        </div>

        <button
          onClick={closeRoom}
          className="mt-6  bg-red-600 text-white rounded-xl w-70 p-3 hover:bg-red-700 transition"
        >
          Deadlinedan oldin to‘xtatish
        </button>
      </div>

      {show && <Winner />}
    </div>
  );
}

export default TestRoom;
