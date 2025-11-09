import { useState } from "react";
import { useNavigate } from "react-router-dom";

// UUID generator (har bir student uchun unique ID)
const generateId = () => {
  return "student-" + Math.random().toString(36).substr(2, 9);
};

function Students() {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !code) {
      return alert("Iltimos, barcha maydonlarni to‘ldiring");
    }

    // ✅ Yangi student ID yaratish
    const studentId = generateId();

    // 🧠 Maʼlumotlarni saqlaymiz
    localStorage.clear();
    localStorage.setItem("studentName", name);
    localStorage.setItem("roomId", code);
    localStorage.setItem("studentId", studentId);

    console.log("Student Name:", name);
    console.log("Room Id:", code);
    console.log("Generated ID:", studentId);

    // ✅ Keyingi sahifaga yo‘naltirish
    navigate("/students/examroom");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="p-10 bg-black text-white rounded-xl flex flex-col gap-6 w-96"
      >
        <h1 className="text-4xl font-bold text-center mb-6">Testga kirish</h1>

        <label className="flex flex-col gap-1">
          <span>Ismingiz</span>
          <input
            type="text"
            value={name}
            placeholder="Ismingizni kiriting"
            onChange={(e) => setName(e.target.value)}
            className="px-3 py-2 rounded-lg text-white bg-gray-800 focus:outline-none"
            required
          />
        </label>

        <label className="flex flex-col gap-1">
          <span>Kod</span>
          <input
            type="number"
            value={code}
            placeholder="Testga kirish kodingizni kiriting"
            onChange={(e) => setCode(e.target.value)}
            className="px-3 py-2 rounded-lg text-white bg-gray-800 focus:outline-none"
            required
          />
        </label>

        <button
          type="submit"
          className="bg-white text-black py-3 rounded-lg font-bold hover:bg-gray-200"
        >
          Testga kirish
        </button>
      </form>
    </div>
  );
}

export default Students;
