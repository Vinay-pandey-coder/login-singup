import SingUp from "./LoginSingup/SingUp";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./LoginSingup/Login";
import Home from "./LoginSingup/Home";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SingUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
