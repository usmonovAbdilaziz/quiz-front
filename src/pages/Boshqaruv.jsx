import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Boshqaruv() {
  const navigate = useNavigate();
  const [errors, setError] = useState("");
  const teacherId = localStorage.getItem("teacherId");
  const token = localStorage.getItem("token");

  const handleButton = async (param) => {
   try {
     if (!teacherId || !token) {
       setError("Xali tizimda ruyhatdan utmagansiz");
       setTimeout(() => {
         setError("");
         navigate("/login");
       }, 5000);
       return;
     }
     const payload = {
       teacherId,
       questions: [],
     };
     const data = await axios.post(`http://localhost:4000/quizs`, payload, {
       headers: { Authorization: `Bearer ${token}` },
     });
     if (data.data.message) {
      localStorage.removeItem('quizId')
       localStorage.setItem("quizId", data.data.data.id || data.data.id);
       navigate(`/home/${param}`);
     }
   } catch (error) {
    console.log("error:",error);
    if(error.status==500){
      navigate('/')
    }
   }
  };
  return (
    <div className="flex flex-col items-center justify-center">
      {/* Row 1: Sarlavha */}
      <h1 className="text-4xl font-bold mb-30 w-200 bg-black px-10 py-4 rounded-2xl text-center">
        Qanday test yaratmoqchisiz
      </h1>

      {/* Row 2: Tugmalar */}
      <div className="flex gap-50">
        <button
          to="yakka"
          onClick={() => handleButton("yakka")}
          className="bg-black  text-white p-20 rounded-xl text-4xl"
        >
          Yakka
        </button>

        <button
          to="jamoaviy"
          onClick={() => handleButton("jamoaviy")}
          className="bg-black text-white p-20 rounded-xl text-4xl "
        >
          Jamoaviy
        </button>
      </div>

      {errors && <p className="text-red-900">{errors}</p>}
    </div>
  );
}

export default Boshqaruv;
