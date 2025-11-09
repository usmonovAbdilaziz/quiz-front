import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Yakka() {
  const teacherId = localStorage.getItem("teacherId");
  const quizId = localStorage.getItem("quizId");
  const token = localStorage.getItem("token");

  const [options, setOptions] = useState(["", "", ""]);
  const [correct, setCorrect] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [testCount, setTestCount] = useState(0); // nechta test patch qilinganini sanaydi

  const [form, setForm] = useState({
    teacherId,
    questions: [
      {
        title: "",
        answers: [],
        answerCount: null,
      },
    ],
  });
  //testlarni olib kelish
  useEffect(() => {
    (async function () {
      try {
        const res = await axios.get(`http://localhost:4000/quizs/${quizId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setTestCount(res.data.data.questions.length);
      } catch (error) {
        console.log("error:", error);
      }
    })();
  }, []);
  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);

    setForm((prev) => ({
      ...prev,
      questions: [
        {
          ...prev.questions[0],
          answers: newOptions,
        },
      ],
    }));
  };

  const addOption = () => {
    setOptions([...options, ""]);
  };

  const handleTitleChange = (value) => {
    setForm((prev) => ({
      ...prev,
      questions: [
        {
          ...prev.questions[0],
          title: value,
        },
      ],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTestCount((prev) => prev + 1);
    const payload = {
      ...form,
      questions: [
        {
          ...form.questions[0],
          answers: options,
          answerCount: Number(correct),
        },
      ],
    };

    try {
      const res = await axios.patch(
        `http://localhost:4000/quizs/${quizId}`,
        payload,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const data = await res.data;
      if (data.message === "success") {
        setSuccessMsg("✅ Test yaratildi!");
        // 2 soniyadan keyin formani tozalaymiz
        setTimeout(() => {
          setSuccessMsg("");
          setOptions(["", "", ""]);
          setCorrect("");
          setForm({
            teacherId,
            questions: [
              {
                title: "",
                answers: [],
                answerCount: null,
              },
            ],
          });
        }, 2000);
      }
    } catch (error) {
      console.log("error:", error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      {/* Yuqorida testlar soni */}

      {/* Xabar chiqishi */}
      {successMsg && (
        <div className="bg-green-500 text-white px-4 py-2 rounded-lg mb-4 text-center animate-pulse">
          {successMsg}
        </div>
      )}

      <h1 className="text-3xl sm:text-4xl mb-4 w-full max-w-2xl bg-black px-6 py-4 rounded-2xl text-center text-white font-bold">
        Yakka tartibli test yaratish
      </h1>

      <div className="bg-black w-full max-w-2xl rounded-2xl p-6 flex flex-col gap-4 text-white">
        <p className="flex gap-20">
          <NavLink
            className="text-white mb-4 flex items-center gap-2 hover:text-gray-400"
            to="/home"
          >
            <i className="fa fa-arrow-left"></i> Qaytish
          </NavLink>
          <div className="text-lg font-semibold text-white">
            🧩 Hozircha <span className="text-green-600">{testCount}</span> ta
            test kiritildi
          </div>
        </p>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-1">
            <label className="text-sm">Savol matnini kiriting</label>
            <input
              type="text"
              value={form.questions[0].title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="Savol matni"
              className="px-3 py-2 rounded-lg text-white border border-white bg-black"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm">Javob variantlarini kiriting</label>
            {options.map((opt, idx) => (
              <input
                key={idx}
                type="text"
                placeholder={`Variant ${idx + 1}`}
                value={opt}
                onChange={(e) => handleOptionChange(idx, e.target.value)}
                className="px-3 py-2 rounded-lg text-white border border-white bg-black"
              />
            ))}

            <button
              type="button"
              onClick={addOption}
              className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg mt-2"
            >
              Variant qo‘shish +
            </button>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm">To‘g‘ri javobni tanlang</label>
            <select
              value={correct}
              onChange={(e) => setCorrect(e.target.value)}
              className="px-3 py-2 rounded-lg text-white bg-black border border-white"
              required
            >
              <option value="">Tanlang</option>
              {options.map((opt, idx) => (
                <option key={idx} value={idx} className="bg-black">
                  {opt || `Variant ${idx + 1}`}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="bg-white text-black py-3 rounded-lg font-bold mt-4 hover:bg-gray-200"
          >
            TESTNI SAQLASH
          </button>
        </form>
      </div>
    </div>
  );
}

export default Yakka;
