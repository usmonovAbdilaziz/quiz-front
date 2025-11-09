import axios from "axios";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

function Signin() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState("");
  const navigate = useNavigate()
  const [msg,setMsg]=useState('')
  const [passwordError, setPasswordError] = useState("");
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Parolni tekshirish
    if (form.password !== form.confirmPassword) {
      setPasswordError("Parollar mos emas!");
      return;
    }
    setPasswordError("");

    const payload = {
      full_name: form.full_name,
      email: form.email,
      phoneNumber: form.phoneNumber,
      password: form.password,
    };

    try {
      const { data } = await axios.post("http://localhost:4000/users", payload);
      setErrors(""); // xatolikni tozalash
      setMsg('Ruyxatdan utish muoffaqqiyatli buldi...')
      setTimeout(() =>
        navigate('/login')
      ,3000);
    } catch (error) {        
      if (error.response) {
        setErrors(error.response.data.message || "Server xatolik berdi");
      } else if (error.request) {
        setErrors("Server javob bermadi");
      } else {
        setErrors(error.message);
      }
      console.error(error);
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
          <h2 className="text-4xl font-semibold mb-6 text-center">
            Ro'yxatdan o'tish
          </h2>

          <form className="space-y-3" onSubmit={handleSubmit}>
            {/* F.I.O */}
            <div style={{ fontSize: "12px" }}>
              <label className="block mb-1">F.I.O</label>
              <input
                value={form.full_name}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, full_name: e.target.value }))
                }
                type="text"
                placeholder="Tuliq ismingizni kiriting"
                className="w-full p-2 rounded-md border border-gray-600 bg-gray-800 text-white focus:outline-none focus:border-blue-500"
                required
              />
            </div>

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

            {/* Telefon */}
            <div style={{ fontSize: "12px" }}>
              <label className="block mb-1">Telefon raqam</label>
              <input
                value={form.phoneNumber}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, phoneNumber: e.target.value }))
                }
                type="tel"
                placeholder="+998 90 123 45 67"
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
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ fontSize: "12px" }}
                className="absolute right-2 mt-2 text-gray-300 hover:text-white"
              >
                <i
                  className={showPassword ? "fas fa-eye-slash" : "fas fa-eye"}
                ></i>
              </button>
            </div>

            {/* Parolni Tasdiqlash */}
            <div style={{ fontSize: "12px" }} className="relative">
              <label className="block mb-1">Parolni Tasdiqlang</label>
              <input
                value={form.confirmPassword}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    confirmPassword: e.target.value,
                  }))
                }
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Parolni qayta kiriting"
                className="w-full p-2 rounded-md border border-gray-600 bg-gray-800 text-white focus:outline-none focus:border-blue-500"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                style={{ fontSize: "12px" }}
                className="absolute right-2 mt-2 text-gray-300 hover:text-white"
              >
                <i
                  className={
                    showConfirmPassword ? "fas fa-eye-slash" : "fas fa-eye"
                  }
                ></i>
              </button>
              {passwordError && (
                <p className="text-red-500 text-xs mt-1">{passwordError}</p>
              )}
            </div>
            {/* Server xatoliklari */}
            {errors && <p className="text-red-500 text-xs mt-1">{errors}</p>}
            {/* Submit */}
            <button
              style={{ fontSize: "12px" }}
              type="submit"
              className="w-full bg-white text-black p-2 rounded-md font-semibold mt-4"
            >
              Kirish
            </button>
            {msg && (
              <p className="text-green-900 text-bold" style={{ fontSize: "12px" }}>
                {msg}
              </p>
            )}
            <NavLink to="/login">Avval ro'yxatdan o'tganmisiz?</NavLink>
          </form>
        </div>
      </div>
    </>
  );
}

export default Signin;
