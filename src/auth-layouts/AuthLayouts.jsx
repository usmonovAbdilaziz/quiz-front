import { Outlet } from "react-router-dom";

function AuthLayouts() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-100">
      <div className="bg-black  flex w-[1100px] h-[600px] rounded-[20px] font-inter cursor-default">
        <Outlet />
      </div>
    </div>
  );
}

export default AuthLayouts;
