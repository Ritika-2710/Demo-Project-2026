import {  useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/SignUp";
import Courses from "./pages/Courses";


function App() {
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem("accessToken");
  });
  return (
    <Routes>
        <Route path="/login" element={<Login setToken={setToken}/>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route
            path="/courses"
            element={token ? <Courses /> : <Navigate to="/login" />}
          />
    
        {/* Default route */}
        <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  )
}

export default App
