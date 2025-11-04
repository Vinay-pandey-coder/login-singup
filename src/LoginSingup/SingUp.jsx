import { useState } from "react";
import Navbar from "./Navbar";
import { Link, useNavigate } from "react-router-dom";

const SignUp = () => {
  const userDetail = {
    name: "",
    email: "",
    password: "",
  };

  const [data, setData] = useState(userDetail);
  const navigate = useNavigate()

  const handleInput = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setData({ ...data, [name]: value });
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    if (data.name == "" || data.email == "" || data.password == "") {
      alert("please Enter Details");
    } else {
      const getData = JSON.parse(localStorage.getItem("user") || "[]");

      let arr = [];
      arr = [...getData];
      arr.push(data);

      localStorage.setItem("user", JSON.stringify(arr));
      alert("singup successfuly !")
      navigate("/login")
    }
  };

  return (
    <>
      <div className="bg-gray-100 min-h-screen">
        <Navbar />

        <div className="flex items-center justify-center px-4 py-12">
          <div className="flex flex-col md:flex-row bg-white shadow-lg rounded-2xl overflow-hidden w-full max-w-4xl">
            <form
              onSubmit={handleSubmit}
              className="flex-1 p-8 flex flex-col justify-center"
            >
              <div className="text-center mb-6">
                <p className="text-3xl font-semibold text-gray-800">Sign Up</p>
              </div>

              <div className="flex flex-col gap-4 mb-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Enter Your Name"
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  onChange={handleInput}
                />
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
                Already have an account?{" "}
                <Link to={"/login"} className="text-blue-600 hover:underline">
                  Login
                </Link>
              </p>

              <button
                type="submit"
                className="cursor-pointer w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-all"
              >
                Sign Up
              </button>
            </form>

            <div className="hidden md:flex items-center justify-center flex-1 bg-gray-50">
              <img
                src="/image/login.jpg"
                alt="Signup Illustration"
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignUp;
