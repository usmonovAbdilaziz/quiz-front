import axios from "axios";
import { useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState("");
    const navigate = useNavigate()
    const [form, setForm] = useState({
      email: "",
      password: "",
    });

   const timeoutRef = useRef(null); // timeoutni saqlash

   const handleSubmit = async (e) => {
     e.preventDefault();

     // eski timeout-ni tozalash
     if (timeoutRef.current) clearTimeout(timeoutRef.current);

     try {
       const payload = {
         email: form.email,
         password: form.password,
       };

       const data = await axios.post("http://localhost:4000/auth", payload);
       localStorage.clear()
       localStorage.setItem('teacherId',data.data.data.id||data.data.id)
       localStorage.setItem("token", data.data.token);
       setErrors("");
       navigate('/home')
     } catch (error) {
       let message = "Xatolik yuz berdi";
       if (error.response) {
         message = error.response.data.message || "Server xatolik berdi";
       } else if (error.request) {
         message = "Server javob bermadi";
       } else {
         message = error.message;
       }

       setErrors(message);

       // 3 soniyadan keyin xatolikni tozalash
       timeoutRef.current = setTimeout(() => setErrors(""), 3000);
     }
   };

  return (
    <>
      {/* Chap qism */}
      <div className="flex-1 flex items-center justify-center">
        <h1 className="text-white text-[75px] font-bold leading-tight px-10 italic">
          Odatdagidan osonroq va unumliroq
        </h1>
      </div>

      {/* Vertikal ajratuvchi chiziq */}
      <div className="w-[2px] h-full bg-white opacity-20"></div>

      {/* O‘ng qism */}
      <div className="flex-1 flex items-center justify-center">
        <div className="text-white p-8 w-100">
          <h2 className="text-4xl font-semibold mb-6 text-center">Kirish</h2>

          <form className="space-y-3" onSubmit={handleSubmit}>
            {/* Email */}
            <div style={{ fontSize: "12px" }}>
              <label className="block mb-1">Email</label>
              <input
                value={form.email}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, email: e.target.value }))
                }
                type="email"
                placeholder="Email manzilingiz"
                className="w-full p-2 rounded-md border border-gray-600 bg-gray-800 text-white focus:outline-none focus:border-blue-500"
                required
              />
            </div>

            {/* Parol */}
            <div style={{ fontSize: "12px" }} className="relative">
              <label className="block mb-1">Parol</label>
              <input
                value={form.password}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, password: e.target.value }))
                }
                type={showPassword ? "text" : "password"}
                placeholder="Parol kiriting"
                className="w-full p-2 rounded-md border border-gray-600 bg-gray-800 text-white focus:outline-none focus:border-blue-500"
                required
              />
              <button
                onClick={() => setShowPassword((prev) => !prev)}
                type="button"
                style={{ fontSize: "12px" }}
                className="absolute right-2 mt-2 text-gray-300 hover:text-white"
              >
                <i
                  className={showPassword ? "fas fa-eye" : "fas fa-eye-slash"}
                ></i>
              </button>
            </div>
            {/* Server xatoliklari */}
            {errors && <p className="text-red-500 text-xs mt-1">{errors}</p>}
            {/* Submit */}
            <button
              style={{ fontSize: "12px" }}
              type="submit"
              className="w-full mb-20 bg-white text-black p-2 rounded-md font-semibold mt-4"
            >
              Kirish
            </button>
            <div className="text-center">
              <NavLink to="/">Ro'yhatdan o'tish!</NavLink>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default Login
