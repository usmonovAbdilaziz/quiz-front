import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Arxiv() {
  const token = localStorage.getItem("token");
  const teacherId = localStorage.getItem("teacherId");
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [openQuizId, setOpenQuizId] = useState(null); // qaysi quiz ochilganini saqlaydi

  useEffect(() => {
    (async function () {
      try {
        const res = await axios.get("http://localhost:4000/quizs", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setData(res.data.data);
      } catch (error) {
        console.log("error:", error);
      }
    })();
  }, []);

  const toggleQuiz = (quizId) => {
    setOpenQuizId(openQuizId === quizId ? null : quizId);
  };
  const handleNavigate = () => {
    navigate("/home/yakka");
  };
  const quizStart = (id) => {
    localStorage.removeItem('quizId')
    localStorage.setItem('quizId',id)
    navigate("/home/test");
  };
  return (
    <div className="p-6 min-h-screen">
      <h1 className="text-3xl text-black font-bold mb-6 text-center">
        🗂 Arxivdagi testlar
      </h1>

      {data.length === 0 ? (
        <p className="text-center text-gray-500">Ma’lumotlar mavjud emas</p>
      ) : (
        <div className="space-y-4">
          {data.map((quiz) => (
            <div
              key={quiz.id}
              className="bg-white rounded-2xl shadow p-4 cursor-pointer hover:bg-gray-50 transition"
            >
              <div
                className="flex justify-between items-center"
                onClick={() => toggleQuiz(quiz.id)}
              >
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">
                    {quiz.title}
                  </h2>
                  <div className="text-sm text-gray-600 flex flex-col gap-2 leading-tight">
                    <p>Tuzuvchi: {quiz.teacher?.full_name}</p>
                    <p>Savollar soni: {quiz.questions?.length || 0}</p>
                  </div>
                </div>
                <span className="text-black">
                  {openQuizId === quiz.id ? "▲" : "▼"}
                  {quiz.teacher.id === teacherId && (
                    <button
                      type="button"
                      onClick={handleNavigate}
                      className="bg-black text-white rounded px-4 py-2 mx-5 "
                    >
                      Davom etish
                    </button>
                  )}
                  <button
                    onClick={()=>quizStart(quiz.id)}
                    className="bg-black text-white rounded px-4 py-2 mx-5 "
                  >
                    {" "}
                    Quizni boshlash
                  </button>
                </span>
              </div>

              {openQuizId === quiz.id && (
                <div className="mt-4 border-t border-gray-300 pt-4 space-y-4">
                  {quiz.questions?.map((q, qIndex) => (
                    <div key={qIndex} className="bg-balck p-4 rounded-lg">
                      <p className="font-medium text-black mb-2">
                        Savol {qIndex + 1}. ( {q.title} )
                      </p>
                      <ul className="space-y-1 ml-4">
                        {q.answers?.map((ans, aIndex) => (
                          <li
                            key={aIndex}
                            className={`px-3 py-2 rounded-lg ${
                              aIndex === q.answerCount
                                ? "bg-green-200 font-semibold text-black"
                                : "bg-white text-black"
                            }`}
                          >
                            {ans}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Arxiv;
