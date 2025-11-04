import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [msg, setMsg] = useState("");


  const handleInput = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    if (name == "email") {
      setEmail(value);
    }
    if (name == "password") {
      setPassword(value);
    }
  };



  const handleSubmit = (e) => {
    e.preventDefault();

    if (email == "" || password == "") {
      alert("please enter details");
    } else {
      let getDetails = JSON.parse(localStorage.getItem("user"));
      getDetails.map((curValue) => {
      let storeEmail = curValue.email;
      let storePassword = curValue.password;

        if (storeEmail == email && storePassword == password) {
          alert("Login successfuly !");
          navigate("/home");
        } else {
          return setMsg("Invaild Email or Password");
        }
      });
    }
  };

  return (
    <>
      <div className="bg-gray-100 min-h-screen">
        <Navbar />

        <p className="errMsg">{msg}</p>

        <div className="flex items-center justify-center px-4 py-12">
          <form
            onSubmit={handleSubmit}
            className="bg-white shadow-lg rounded-2xl w-full max-w-md p-8"
          >
            <div className="text-center mb-6">
              <p className="text-3xl font-semibold text-gray-800">Log In</p>
            </div>

            <div className="flex flex-col gap-4 mb-4">
              <input
                type="email"
                name="email"
                placeholder="Enter Your Email"
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                onChange={handleInput}
              />
              <input
                type="password"
                name="password"
                placeholder="Enter Your Password"
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                onChange={handleInput}
              />
            </div>

            <p className="text-sm text-gray-600 mb-4 text-center">
              Create an account?{" "}
              <Link to={"/"} className="text-blue-600 hover:underline">
                Sign Up
              </Link>
            </p>

            <button
              type="submit"
              className="cursor-pointer w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-all"
            >
              Log In
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
