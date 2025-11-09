import { useState } from "react";

function ModalCard({ close, counts }) {
  const [count, setCount] = useState(0);
  const roomId = localStorage.getItem("roomId") || "000000";

  const handleClose = () => {
    counts(count);
    close(); // faqat modalni yopadi
  };

  return (
    <div className="fixed inset-0 text-black flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-[400px] text-center">
        <div className="bg-black text-white px-6 py-3 rounded-xl text-4xl mb-6">
          Room ID: {roomId}
        </div>
        <small>Testni ishlash uchun vaqitni belgilang, (minutda) da</small>
        <div className="flex flex-col items-center gap-4">
          <input
            value={count}
            onChange={(e) => setCount(e.target.value)}
            type="number"
            placeholder="O'quvchilar soni"
            className="border border-gray-400 rounded-lg px-3 py-2 w-40 text-center"
          />

          <div className="flex justify-center gap-4">
            <button
              onClick={handleClose}
              className="px-6 py-2 bg-gray-300 rounded-xl hover:bg-gray-400 transition"
            >
              Boshlash
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ModalCard;
