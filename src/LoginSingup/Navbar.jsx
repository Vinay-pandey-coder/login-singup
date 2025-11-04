import React from 'react'

const Navbar = () => {
  return (
    <>
      <nav className="bg-white shadow-md py-7 px-7">
        <ul className="flex items-center gap-8">
          <li>
            <a
              href=""
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Explore
            </a>
          </li>
          <li>
            <a
              href="  "
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Sign Up
            </a>
          </li>
          <li>
            <a
              href=""
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Login
            </a>
          </li>
        </ul>
      </nav>
    </>
  )
}

export default Navbar