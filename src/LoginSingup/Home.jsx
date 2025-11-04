import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

const Home = () => {
  const naviget = useNavigate()
  const logout = () =>{
      naviget("/")
  }
  return (
    <>
      <div className="bg-gray-100 min-h-screen">
        <Navbar />
        <div className="px-8 py-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-6">
            Welcome to Home Page
          </h1>
          <button onClick={logout} className="cursor-pointer bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-all">
            Log Out
          </button>
        </div>
      </div>
    </>
  );
};

export default Home;
