import { Route, Routes } from "react-router-dom";
import UserNav from "./components/UserNav";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import Todo from "./components/todo/Todo";
import Layout from "./layout/Layout";
import { ProtectedRoute } from "./routes/ProtectedRoute";
import AuthProtectedRoute from "./routes/AuthProtectedRoute";


function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Layout/>}>
          <Route element={<ProtectedRoute/>}>
            <Route path="/todos" element={<Todo/>}/>
          </Route>
          <Route element={<AuthProtectedRoute/>}>
            <Route path="/login" element={<Login/>}/>
            <Route path="/register" element={<Register/>}/>
          </Route>
        </Route>
      </Routes>
    </div>
  );
}

export default App;

