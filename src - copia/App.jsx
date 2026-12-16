
import { BrowserRouter, Routes, Route } from "react-router";
import Landing from "./pages/Landing";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import NotFoun from "./pages/NotFoun";



//rafce
const App = () => {
  return (

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="*" element={<NotFoun/>} />
      </Routes>
    </BrowserRouter>
  
  )
}

export default App