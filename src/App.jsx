import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import Signin from "./auth/Signin";
import Login from "./auth/Login";
import AuthLayouts from "./auth-layouts/AuthLayouts";
import HomeLayouts from "./auth-layouts/HomeLayouts";
import Arxiv from "./pages/Arxiv";
import Students from "./pages/Students";
import Boshqaruv from "./pages/Boshqaruv";
import Jamoaviy from "./tests/Jamoaviy";
import Yakka from "./tests/Yakka";
import NotFound from "./auth-layouts/NotFound";
import TestRoom from "./tests/TestRoom";
import Winner from "./tests/Winner";
import ExamRoom from "./pages/ExamRoom";
import StudentLatouts from "./auth-layouts/StudentLatouts";
import { Test } from "./tests/Test";

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route path="/" element={<AuthLayouts />}>
          <Route index element={<Signin />} />
          <Route path="login" element={<Login />} />
        </Route>
        <Route path="students" element={<StudentLatouts />}>
          <Route index element={<Students />} />
          <Route path="examroom" element={<ExamRoom />} />
        </Route>
        <Route path="home" element={<HomeLayouts />}>
          <Route index element={<Boshqaruv />} />
          <Route path="arxiv" element={<Arxiv />} />
          <Route path="students" element={<Students />} />
          <Route path="yakka" element={<Yakka />} />
          <Route path="jamoaviy" element={<Jamoaviy />} />
          <Route path="test" element={<Test />} />
          <Route path="winner" element={<Winner />} />
          <Route path="testroom" element={<TestRoom />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    )
  );
  return (
    <div className="bg-white min-h-screen  ">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
//login signin qismi buldi qolganini shu qisimdan davom ettir
