import { NavLink, Outlet } from "react-router-dom";

function HomeLayouts() {
  return (
    <div className="flex h-screen bg-gray-900 font-inter text-white">
      {/* Chap panel (Sidebar) */}
      <aside className="w-64 bg-black p-5 flex flex-col">
        <h1 className="text-2xl p-2 font-bold mb-6">TEST BREND</h1>

        <nav className="flex flex-col gap-3">
          <p className="p-2">Profile</p>
          <NavLink to="/home" className="hover:bg-gray-700 p-2 rounded">
            Boshqaruv
          </NavLink>
          <NavLink
            to="/home/students"
            className="hover:bg-gray-700 p-2 rounded"
          >
            O'quvchilar
          </NavLink>
          <NavLink to="/home/arxiv" className="hover:bg-gray-700 p-2 rounded">
            Arxiv
          </NavLink>
          
        </nav>
      </aside>

      {/* O‘ng panel (content) */}
      <main className="flex-1 bg-white p-6 overflow-y-auto">
        {/* Outlet orqali ichki sahifalar (masalan, Profile, Tasks, Cardlar) chiqadi */}
        <Outlet />
      </main>
    </div>
  );
}

export default HomeLayouts;
