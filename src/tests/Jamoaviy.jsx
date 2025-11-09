import { NavLink } from "react-router-dom";


function Jamoaviy() {
  return (
    <div>
      <h1 className="bg-black">Jamoaviy</h1>

      <NavLink className="bg-black px-4 py-2 rounded-2xl" to="/home">
        {" "}
        <i className="fa fa-arrow-left"></i> Qaytish
      </NavLink>
    </div>
  );
}

export default Jamoaviy
